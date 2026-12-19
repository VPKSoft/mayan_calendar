/**
 * Conversions between the Maya calendar (Long Count, Tzolk'in, Haab', Lords of the Night) and the proleptic
 * Gregorian and Julian calendars.
 *
 * The folder has no dependencies on React or the rest of the application (only on `astronomia`), so it can be
 * published as an npm package of its own. A TypeScript port of the VPKSoft.MayanCalendar .NET library.
 */
export type { HaabDate, TzolkinDate } from "./CalendarRound.ts";
export { findCalendarRound, haab, lordOfTheNight, tzolkin, tzolkinPosition } from "./CalendarRound.ts";
export type { Correlation } from "./Correlations.ts";
export { correlations, findCorrelation, gmtCorrelation } from "./Correlations.ts";
export type { LongCount } from "./LongCount.ts";
export {
    dayNumberToLongCount,
    formatLongCount,
    isValidDayNumber,
    longCountToDayNumber,
    maxDayNumber,
    parseLongCount,
    periodDays,
    periodSizes,
    shortPeriods,
    writtenPeriods,
} from "./LongCount.ts";
export { MayanDate } from "./MayanDate.ts";
export { MayanDateError } from "./MayanDateError.ts";
export type { LongCountPeriod } from "./Names.ts";
export {
    haabMonthNames,
    haabName,
    longCountPeriodNames,
    longCountPeriods,
    tzolkinDayNames,
    tzolkinName,
} from "./Names.ts";
export type { CalendarDate, EraYear, WesternCalendar } from "./WesternCalendars.ts";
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
} from "./WesternCalendars.ts";
