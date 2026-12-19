/**
 * Conversions between the Julian Day Number (JDN) and the proleptic Gregorian and Julian calendars. The arithmetic
 * comes from the `astronomia` library (Meeus, Astronomical Algorithms, chapter 7).
 *
 * Years are astronomical: year 0 is 1 BCE, year -1 is 2 BCE and so on (see {@link toEraYear}).
 */
import {
    CalendarGregorianToJD,
    CalendarJulianToJD,
    JDToCalendarGregorian,
    JDToCalendarJulian,
    LeapYearGregorian,
    LeapYearJulian,
} from "astronomia/julian";
import { MayanDateError } from "./MayanDateError.ts";

/** A western calendar. */
type WesternCalendar = "gregorian" | "julian";

/** A date of a western calendar. */
type CalendarDate = {
    /** The astronomical year: 0 is 1 BCE, -1 is 2 BCE. */
    year: number;
    /** The month, 1-12. */
    month: number;
    /** The day of the month, 1-31. */
    day: number;
};

/** A year with its era: CE (common era, AD) or BCE (before common era, BC). */
type EraYear = { year: number; era: "CE" | "BCE" };

/** Gets a value indicating whether the year is a leap year in the calendar. */
const isLeapYear = (year: number, calendar: WesternCalendar = "gregorian") =>
    calendar === "julian" ? LeapYearJulian(year) : LeapYearGregorian(year);

/** Gets the number of days in a month (1-12) of the year in the calendar. */
const daysInMonth = (year: number, month: number, calendar: WesternCalendar = "gregorian") => {
    if (month === 2) {
        return isLeapYear(year, calendar) ? 29 : 28;
    }
    return [4, 6, 9, 11].includes(month) ? 30 : 31;
};

/** Gets a value indicating whether the date exists in the calendar. */
const isValidCalendarDate = ({ year, month, day }: CalendarDate, calendar: WesternCalendar = "gregorian") =>
    Number.isInteger(year) &&
    Number.isInteger(month) &&
    Number.isInteger(day) &&
    month >= 1 &&
    month <= 12 &&
    day >= 1 &&
    day <= daysInMonth(year, month, calendar);

/**
 * Converts a calendar date to a Julian Day Number (the JDN of the day's noon).
 * @throws {MayanDateError} The date does not exist or is before JDN 0 (1 January 4713 BCE, Julian).
 */
const calendarDateToJdn = (date: CalendarDate, calendar: WesternCalendar = "gregorian") => {
    if (!isValidCalendarDate(date, calendar)) {
        throw new MayanDateError(`Invalid ${calendar} date: ${date.year}-${date.month}-${date.day}.`);
    }
    const jd = (calendar === "julian" ? CalendarJulianToJD : CalendarGregorianToJD)(date.year, date.month, date.day);
    const jdn = Math.round(jd + 0.5);
    if (jdn < 0) {
        throw new MayanDateError("Dates before the Julian Day Number 0 are not supported.");
    }
    return jdn;
};

/** Converts a Julian Day Number to a calendar date. */
const jdnToCalendarDate = (jdn: number, calendar: WesternCalendar = "gregorian"): CalendarDate => {
    const { year, month, day } = (calendar === "julian" ? JDToCalendarJulian : JDToCalendarGregorian)(jdn - 0.5);
    return { year, month, day: Math.floor(day) };
};

/** Converts a calendar date to a Julian Day Number using the proleptic Gregorian calendar. */
const gregorianToJdn = (date: CalendarDate) => calendarDateToJdn(date, "gregorian");

/** Converts a Julian Day Number to a proleptic Gregorian calendar date. */
const jdnToGregorian = (jdn: number) => jdnToCalendarDate(jdn, "gregorian");

/** Converts a Julian calendar date to a Julian Day Number. */
const julianToJdn = (date: CalendarDate) => calendarDateToJdn(date, "julian");

/** Converts a Julian Day Number to a Julian calendar date. */
const jdnToJulian = (jdn: number) => jdnToCalendarDate(jdn, "julian");

/** Gets the day of the week of a Julian Day Number: 0 is Sunday, 6 is Saturday (like `Date.getDay`). */
const jdnToWeekday = (jdn: number) => (((jdn + 1) % 7) + 7) % 7;

/** Converts an astronomical year to a year with an era: 0 is 1 BCE, -1 is 2 BCE. */
const toEraYear = (year: number): EraYear => (year > 0 ? { year, era: "CE" } : { year: 1 - year, era: "BCE" });

/** Converts a year with an era to an astronomical year: 1 BCE is 0, 2 BCE is -1. */
const fromEraYear = ({ year, era }: EraYear) => (era === "CE" ? year : 1 - year);

export type { CalendarDate, EraYear, WesternCalendar };
export {
    calendarDateToJdn,
    daysInMonth,
    fromEraYear,
    gregorianToJdn,
    isLeapYear,
    isValidCalendarDate,
    jdnToCalendarDate,
    jdnToGregorian,
    jdnToJulian,
    jdnToWeekday,
    julianToJdn,
    toEraYear,
};
