import { describe, expect, it } from "vitest";
import {
    correlations,
    daysInMonth,
    findCalendarRound,
    fromEraYear,
    gregorianToJdn,
    haab,
    jdnToGregorian,
    jdnToJulian,
    lordOfTheNight,
    MayanDate,
    MayanDateError,
    maxDayNumber,
    parseLongCount,
    toEraYear,
    tzolkin,
    tzolkinDayNames,
} from "./Index.ts";

describe("Long Count", () => {
    it("converts 13.0.0.0.0 to 21 December 2012 with the GMT correlation", () => {
        const date = MayanDate.fromLongCount("13.0.0.0.0");
        expect(date.dayNumber).toBe(1_872_000);
        expect(date.jdn).toBe(2_456_283);
        expect(date.gregorian).toEqual({ year: 2012, month: 12, day: 21 });
        expect(date.weekday).toBe(5); // Friday
        expect(date.calendarRound).toBe("4 Ajaw 3 K'ank'in");
        expect(date.lordOfTheNight).toBe(9);
    });

    it("places the creation date 0.0.0.0.0 at 4 Ajaw 8 Kumk'u, 11 August 3114 BCE (Gregorian)", () => {
        const date = new MayanDate(0);
        expect(date.gregorian).toEqual({ year: -3113, month: 8, day: 11 });
        expect(date.julian).toEqual({ year: -3113, month: 9, day: 6 });
        expect(date.calendarRound).toBe("4 Ajaw 8 Kumk'u");
        expect(date.lordOfTheNight).toBe(9);
    });

    it("converts Gregorian dates back to the same Long Count", () => {
        const date = MayanDate.fromCalendarDate({ year: 2012, month: 12, day: 21 });
        expect(date.toString()).toBe("13.0.0.0.0");
        expect(MayanDate.fromCalendarDate({ year: 2012, month: 12, day: 20 }).toString()).toBe("12.19.19.17.19");
    });

    it("gives the death of K'inich Janaab' Pakal, 9.12.11.5.18, as 6 Etz'nab' 11 Yax", () => {
        const date = MayanDate.fromLongCount("9.12.11.5.18");
        expect(date.calendarRound).toBe("6 Etz'nab' 11 Yax");
        // 28 August 683 (Julian) with the Thompson (Lounsbury) correlation, two days earlier with the GMT correlation.
        expect(date.withCorrelation(584285).julian).toEqual({ year: 683, month: 8, day: 28 });
        expect(date.julian).toEqual({ year: 683, month: 8, day: 26 });
    });

    it("parses and formats the higher periods", () => {
        expect(parseLongCount("1.0.0.0.0.0")).toMatchObject({ piktun: 1, baktun: 0, kin: 0 });
        expect(MayanDate.fromLongCount("1.0.0.0.0.0").dayNumber).toBe(2_880_000);
        expect(MayanDate.fromLongCount("1.0.0.0.0.0").toString()).toBe("1.0.0.0.0.0");
        expect(new MayanDate(5).toString()).toBe("0.0.0.0.5");
        expect(new MayanDate(5).toString(true)).toBe("0.0.0.0.0.0.0.0.5");
        expect(new MayanDate(maxDayNumber).toString()).toBe("19.19.19.19.19.19.19.17.19");
        expect(parseLongCount(" 9 . 12 .11.5.18 ")).toMatchObject({ baktun: 9, katun: 12, tun: 11, winal: 5, kin: 18 });
    });

    it("rejects invalid Long Count dates", () => {
        expect(() => parseLongCount("13.0.0.18.0")).toThrow(MayanDateError);
        expect(() => parseLongCount("13.0.0.0.20")).toThrow(MayanDateError);
        expect(() => parseLongCount("13.0.x.0.0")).toThrow(MayanDateError);
        expect(() => parseLongCount("1.1.1.1.1.1.1.1.1.1")).toThrow(MayanDateError);
        expect(() => parseLongCount("")).toThrow(MayanDateError);
        expect(() => new MayanDate(-1)).toThrow(MayanDateError);
        expect(() => new MayanDate(maxDayNumber + 1)).toThrow(MayanDateError);
        expect(() => MayanDate.fromCalendarDate({ year: -3113, month: 8, day: 10 })).toThrow(MayanDateError);
    });

    it("adds days across period boundaries", () => {
        const date = MayanDate.fromLongCount("12.19.19.17.19").addDays(1);
        expect(date.toString()).toBe("13.0.0.0.0");
        expect(date.addDays(-1).toString()).toBe("12.19.19.17.19");
    });
});

describe("Calendar Round", () => {
    it("cycles the Tzolk'in through 260 days and the Haab' through 365 days", () => {
        const seen = new Set<string>();
        for (let day = 0; day < 260; day++) {
            const t = tzolkin(day);
            seen.add(`${t.number} ${t.name}`);
        }
        expect(seen.size).toBe(260);
        expect(tzolkin(260)).toEqual(tzolkin(0));
        expect(haab(365)).toEqual(haab(0));
        // The five days of Wayeb' end the Haab' year and are followed by 0 Pop.
        const firstPop = 365 - (17 * 20 + 8);
        expect(haab(firstPop)).toEqual({ day: 0, monthIndex: 0, month: "Pop" });
        expect(haab(firstPop - 1)).toEqual({ day: 4, monthIndex: 18, month: "Wayeb'" });
        expect(tzolkin(1)).toEqual({ number: 5, dayIndex: 0, name: tzolkinDayNames[0] });
    });

    it("cycles the Lords of the Night G1-G9", () => {
        expect([0, 1, 2, 8, 9].map(lordOfTheNight)).toEqual([9, 1, 2, 8, 9]);
    });

    it("finds the next occurrence of a Calendar Round date", () => {
        // 4 Ajaw 8 Kumk'u returns after 18 980 days (52 Haab' years).
        expect(findCalendarRound(1, { number: 4, dayIndex: 19 }, { day: 8, monthIndex: 17 })).toBe(18_980);
        expect(findCalendarRound(0, { number: 4, dayIndex: 19 }, { day: 8, monthIndex: 17 })).toBe(0);
        // Ajaw never falls on the day 0 of a month: the combination does not exist.
        expect(findCalendarRound(0, { number: 1, dayIndex: 19 }, { day: 0, monthIndex: 0 })).toBeNull();
    });
});

describe("Western calendars", () => {
    it("converts between the Julian Day Number and the Gregorian calendar", () => {
        expect(gregorianToJdn({ year: 2000, month: 1, day: 1 })).toBe(2_451_545);
        expect(jdnToGregorian(2_451_545)).toEqual({ year: 2000, month: 1, day: 1 });
        expect(jdnToJulian(2_299_161)).toEqual({ year: 1582, month: 10, day: 5 });
        expect(jdnToGregorian(2_299_161)).toEqual({ year: 1582, month: 10, day: 15 });
    });

    it("knows the month lengths and leap years", () => {
        expect(daysInMonth(2024, 2)).toBe(29);
        expect(daysInMonth(1900, 2)).toBe(28);
        expect(daysInMonth(1900, 2, "julian")).toBe(29);
        expect(daysInMonth(2025, 4)).toBe(30);
        expect(() => gregorianToJdn({ year: 2025, month: 2, day: 29 })).toThrow(MayanDateError);
    });

    it("converts astronomical years to years with an era", () => {
        expect(toEraYear(0)).toEqual({ year: 1, era: "BCE" });
        expect(toEraYear(-3113)).toEqual({ year: 3114, era: "BCE" });
        expect(fromEraYear({ year: 3114, era: "BCE" })).toBe(-3113);
        expect(fromEraYear({ year: 2012, era: "CE" })).toBe(2012);
    });
});

describe("Correlations", () => {
    it("lists unique correlations in ascending order with GMT", () => {
        const jdns = correlations.map(c => c.jdn);
        expect([...jdns].sort((a, b) => a - b)).toEqual(jdns);
        expect(new Set(jdns).size).toBe(jdns.length);
        expect(new MayanDate(0).correlationName).toMatch(/^GMT/);
    });

    it("keeps the Maya date and moves the western date when the correlation changes", () => {
        const date = MayanDate.fromLongCount("13.0.0.0.0").withCorrelation(584285);
        expect(date.toString()).toBe("13.0.0.0.0");
        expect(date.gregorian).toEqual({ year: 2012, month: 12, day: 23 });
    });
});
