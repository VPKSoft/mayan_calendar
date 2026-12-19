import { type HaabDate, haab, lordOfTheNight, type TzolkinDate, tzolkin } from "./CalendarRound.ts";
import { findCorrelation, gmtCorrelation } from "./Correlations.ts";
import {
    assertDayNumber,
    dayNumberToLongCount,
    formatLongCount,
    type LongCount,
    longCountToDayNumber,
    parseLongCount,
} from "./LongCount.ts";
import { MayanDateError } from "./MayanDateError.ts";
import {
    type CalendarDate,
    calendarDateToJdn,
    jdnToCalendarDate,
    jdnToWeekday,
    type WesternCalendar,
} from "./WesternCalendars.ts";

/**
 * An immutable Maya date: a day number (days since the creation date 0.0.0.0.0) and the correlation (the Julian Day
 * Number of 0.0.0.0.0) used to convert it to and from western calendars.
 *
 * @example
 * const date = MayanDate.fromLongCount("13.0.0.0.0");
 * date.gregorian; // { year: 2012, month: 12, day: 21 }
 * date.calendarRound; // "4 Ajaw 3 K'ank'in"
 */
class MayanDate {
    /** The number of days since the creation date 0.0.0.0.0. */
    readonly dayNumber: number;

    /** The Julian Day Number of the creation date 0.0.0.0.0 (the correlation constant). */
    readonly correlation: number;

    /**
     * Creates a Maya date from a day number.
     * @param dayNumber The number of days since 0.0.0.0.0.
     * @param correlation The Julian Day Number of 0.0.0.0.0; the GMT correlation (584283) by default.
     * @throws {MayanDateError} The day number or the correlation is invalid.
     */
    constructor(dayNumber: number, correlation: number = gmtCorrelation) {
        assertDayNumber(dayNumber);
        if (!Number.isInteger(correlation) || correlation < 0) {
            throw new MayanDateError("The correlation must be a non-negative integer Julian Day Number.");
        }
        this.dayNumber = dayNumber;
        this.correlation = correlation;
    }

    /** Creates a Maya date from a Long Count date, as an object or as text such as `13.0.0.0.0`. */
    static fromLongCount(longCount: Partial<LongCount> | string, correlation: number = gmtCorrelation) {
        const value = typeof longCount === "string" ? parseLongCount(longCount) : longCount;
        return new MayanDate(longCountToDayNumber(value), correlation);
    }

    /** Creates a Maya date from a Julian Day Number. */
    static fromJdn(jdn: number, correlation: number = gmtCorrelation) {
        return new MayanDate(jdn - correlation, correlation);
    }

    /** Creates a Maya date from a proleptic Gregorian (or Julian) calendar date; the year is astronomical. */
    static fromCalendarDate(
        date: CalendarDate,
        correlation: number = gmtCorrelation,
        calendar: WesternCalendar = "gregorian"
    ) {
        return MayanDate.fromJdn(calendarDateToJdn(date, calendar), correlation);
    }

    /** Creates a Maya date from the local date of a JavaScript `Date`. */
    static fromDate(date: Date, correlation: number = gmtCorrelation) {
        return MayanDate.fromCalendarDate(
            { year: date.getFullYear(), month: date.getMonth() + 1, day: date.getDate() },
            correlation
        );
    }

    /** Gets today's Maya date (by the local time). */
    static today(correlation: number = gmtCorrelation) {
        return MayanDate.fromDate(new Date(), correlation);
    }

    /** Gets the Long Count date. */
    get longCount(): LongCount {
        return dayNumberToLongCount(this.dayNumber);
    }

    /** Gets the Julian Day Number. */
    get jdn() {
        return this.dayNumber + this.correlation;
    }

    /** Gets the Tzolk'in date. */
    get tzolkin(): TzolkinDate {
        return tzolkin(this.dayNumber);
    }

    /** Gets the Haab' date. */
    get haab(): HaabDate {
        return haab(this.dayNumber);
    }

    /** Gets the Lord of the Night as a number 1-9 (G1-G9). */
    get lordOfTheNight() {
        return lordOfTheNight(this.dayNumber);
    }

    /** Gets the Calendar Round as text, e.g. `4 Ajaw 8 Kumk'u`. */
    get calendarRound() {
        const t = this.tzolkin;
        const h = this.haab;
        return `${t.number} ${t.name} ${h.day} ${h.month}`;
    }

    /** Gets the proleptic Gregorian calendar date; the year is astronomical (0 is 1 BCE). */
    get gregorian(): CalendarDate {
        return jdnToCalendarDate(this.jdn, "gregorian");
    }

    /** Gets the Julian calendar date; the year is astronomical (0 is 1 BCE). */
    get julian(): CalendarDate {
        return jdnToCalendarDate(this.jdn, "julian");
    }

    /** Gets the day of the week: 0 is Sunday, 6 is Saturday. */
    get weekday() {
        return jdnToWeekday(this.jdn);
    }

    /** Gets the name of the correlation, or `undefined` for a custom one. */
    get correlationName() {
        return findCorrelation(this.correlation)?.name;
    }

    /** Gets a new date the given number of days later (or earlier, if negative). */
    addDays(days: number) {
        return new MayanDate(this.dayNumber + days, this.correlation);
    }

    /** Gets the same Maya date with another correlation (so a different western date). */
    withCorrelation(correlation: number) {
        return new MayanDate(this.dayNumber, correlation);
    }

    /** Gets a value indicating whether the dates are the same day (the correlation is ignored). */
    equals(other: MayanDate) {
        return this.dayNumber === other.dayNumber;
    }

    /**
     * Gets the Long Count date with dots: the five classic periods (and any higher period that is not zero), or all
     * nine periods when `long` is true.
     */
    toString(long = false) {
        return formatLongCount(this.longCount, long);
    }
}

export { MayanDate };
