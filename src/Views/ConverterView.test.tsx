import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App as AntdApp } from "antd";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AntdThemeProvider } from "../Context/AntdThemeContext.tsx";
import { ConverterView } from "./ConverterView.tsx";

// jsdom cannot render HTML to an image: return a fake PNG.
vi.mock("html-to-image", () => ({
    toBlob: vi.fn(async () => new Blob(["png"], { type: "image/png" })),
}));

const renderView = () =>
    render(
        <AntdThemeProvider>
            <AntdApp>
                <ConverterView />
            </AntdApp>
        </AntdThemeProvider>
    );

const setLongCount = async (text: string) => {
    const longCount = screen.getByRole("textbox", { name: "Long Count" });
    await userEvent.clear(longCount);
    await userEvent.type(longCount, text);
};

describe("inscription image", () => {
    const write = vi.fn(async (_items: unknown[]) => undefined);

    beforeEach(() => {
        vi.stubGlobal(
            "ClipboardItem",
            class {
                constructor(readonly items: Record<string, Promise<Blob>>) {}
            }
        );
        Object.defineProperty(navigator, "clipboard", { value: { write }, configurable: true });
        URL.createObjectURL = vi.fn(() => "blob:inscription");
        URL.revokeObjectURL = vi.fn();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        write.mockClear();
    });

    it("downloads the inscription as a PNG named after the Long Count", async () => {
        const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => undefined);
        renderView();
        await setLongCount("13.0.0.0.0");
        await userEvent.click(screen.getByRole("button", { name: "Download as an image (PNG)" }));
        await waitFor(() => expect(click).toHaveBeenCalled());
        const link = click.mock.contexts[0] as HTMLAnchorElement;
        expect(link.download).toBe("maya-13.0.0.0.0.png");
        expect(link.href).toBe("blob:inscription");
        click.mockRestore();
    });

    it("copies the inscription image to the clipboard", async () => {
        renderView();
        await userEvent.click(screen.getByRole("button", { name: "Copy the image to the clipboard" }));
        await waitFor(() => expect(write).toHaveBeenCalledTimes(1));
        const [item] = write.mock.calls[0][0] as { items: Record<string, Promise<Blob>> }[];
        expect((await item.items["image/png"]).type).toBe("image/png");
        expect(await screen.findByText("The inscription image was copied to the clipboard.")).toBeInTheDocument();
    });

    it("tells when copying fails", async () => {
        write.mockRejectedValueOnce(new Error("denied"));
        renderView();
        await userEvent.click(screen.getByRole("button", { name: "Copy the image to the clipboard" }));
        expect(await screen.findByText("Copying the image to the clipboard failed.")).toBeInTheDocument();
    });
});

describe("higher periods", () => {
    afterEach(() => localStorage.clear());

    it("marks the kalabtun, k'inchiltun and alautun glyphs as artistic interpretations", async () => {
        renderView();
        expect(screen.queryByRole("note")).not.toBeInTheDocument();
        await userEvent.click(screen.getByRole("switch", { name: "Higher periods" }));
        expect(screen.getByRole("note")).toHaveTextContent(/not real Maya glyphs/);
        expect(screen.getByText("0 Alautun *")).toBeInTheDocument();
        expect(screen.getByText("0 Piktun", { selector: ".Inscription-caption" })).toBeInTheDocument();
    });
});
