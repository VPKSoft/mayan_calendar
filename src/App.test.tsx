import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App as AntdApp } from "antd";
import { describe, expect, it } from "vitest";
import { App } from "./App.tsx";
import { AntdThemeProvider } from "./Context/AntdThemeContext.tsx";
import { appConfig } from "./Utilities/AppConfig.ts";

const renderApp = () =>
    render(
        <AntdThemeProvider>
            <AntdApp>
                <App />
            </AntdApp>
        </AntdThemeProvider>
    );

describe("App", () => {
    it("converts a Long Count date to a Gregorian date", async () => {
        renderApp();
        expect(screen.getByText(appConfig.name)).toBeInTheDocument();
        const longCount = screen.getByRole("textbox", { name: "Long Count" });
        await userEvent.clear(longCount);
        await userEvent.type(longCount, "13.0.0.0.0");
        expect(screen.getByRole("spinbutton", { name: "Year" })).toHaveValue("2012");
        expect(screen.getByRole("spinbutton", { name: "Day" })).toHaveValue("21");
        expect(screen.getAllByText("Friday, December 21, 2012 CE").length).toBeGreaterThan(0);
        expect(screen.getAllByText(/4 Ajaw 3 K'ank'in/).length).toBeGreaterThan(0);
    });

    it("converts a Gregorian date to a Long Count date", async () => {
        renderApp();
        const longCount = screen.getByRole("textbox", { name: "Long Count" });
        await userEvent.clear(longCount);
        await userEvent.type(longCount, "13.0.0.0.0");
        const year = screen.getByRole("spinbutton", { name: "Year" });
        await userEvent.clear(year);
        await userEvent.type(year, "2013");
        expect(longCount).toHaveValue("13.0.1.0.5");
        await userEvent.click(screen.getByRole("button", { name: /Next day/ }));
        expect(longCount).toHaveValue("13.0.1.0.6");
    });

    it("shows an error for an invalid Long Count date", async () => {
        renderApp();
        const longCount = screen.getByRole("textbox", { name: "Long Count" });
        await userEvent.clear(longCount);
        await userEvent.type(longCount, "13.0.0.18.0");
        expect(screen.getByText(/Not a valid Long Count date/)).toBeInTheDocument();
    });

    it("remembers dark mode", async () => {
        renderApp();
        await userEvent.click(screen.getByRole("switch", { name: "Dark mode" }));
        expect(localStorage.getItem("darkMode")).toBe("true");
    });

    it("shows the copyright and the license in the About dialog", async () => {
        renderApp();
        await userEvent.click(screen.getByRole("button", { name: "About" }));
        expect(await screen.findByText(new RegExp(`Copyright © ${appConfig.copyrightYears}`))).toBeInTheDocument();
        expect(screen.getByText(/MIT License/)).toBeInTheDocument();
        expect(screen.getByText(/Tzolk'in day signs by CJLL Wright/)).toBeInTheDocument();
    });
});
