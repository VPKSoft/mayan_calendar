/**
 * The Maya Long Count: a count of days since the creation date 0.0.0.0.0 (written 13.0.0.0.0 by the Maya),
 * 11 August 3114 BCE in the proleptic Gregorian calendar with the GMT correlation.
 *
 * The count is called the "day number" here. Besides the five classic periods (b'ak'tun, k'atun, tun, winal and
 * k'in) the higher periods piktun, kalabtun, k'inchiltun and alautun (Mayanist inventions) are supported.
 */
import { MayanDateError } from "./MayanDateError.ts";
import { type LongCountPeriod, longCountPeriods } from "./Names.ts";

/** A Long Count date: the number of each period. */
type LongCount = Record<LongCountPeriod, number>;

/** The number of days in each Long Count period. */
const periodDays: Record<LongCountPeriod, number> = {
    kin: 1,
    winal: 20,
    tun: 360,
    katun: 7_200,
    baktun: 144_000,
    piktun: 2_880_000,
    kalabtun: 57_600_000,
    kinchiltun: 1_152_000_000,
    alautun: 23_040_000_000,
};

/** The number of values of each period: a winal has 18 (0-17), the others 20 (0-19). */
const periodSizes: Record<LongCountPeriod, number> = {
    kin: 20,
    winal: 18,
    tun: 20,
    katun: 20,
    baktun: 20,
    piktun: 20,
    kalabtun: 20,
    kinchiltun: 20,
    alautun: 20,
};

/** The largest supported day number: 19.19.19.19.19.19.19.17.19. */
const maxDayNumber = periodDays.alautun * periodSizes.alautun - 1;

/** The periods of the classic (short) Long Count, from b'ak'tun down to k'in. */
const shortPeriods: readonly LongCountPeriod[] = ["baktun", "katun", "tun", "winal", "kin"];

/** All periods from alautun down to k'in, the order they are written in. */
const writtenPeriods: readonly LongCountPeriod[] = [...longCountPeriods].reverse();

/** Gets a value indicating whether the value is a supported day number. */
const isValidDayNumber = (dayNumber: number) =>
    Number.isInteger(dayNumber) && dayNumber >= 0 && dayNumber <= maxDayNumber;

/** Throws a {@link MayanDateError} unless the value is a supported day number. */
const assertDayNumber = (dayNumber: number) => {
    if (!isValidDayNumber(dayNumber)) {
        throw new MayanDateError(
            dayNumber < 0
                ? "The date is before the Maya creation date 0.0.0.0.0 (13.0.0.0.0)."
                : `The day number must be an integer between 0 and ${maxDayNumber}.`
        );
    }
};

/** Converts a day number (days since 0.0.0.0.0) to a Long Count date. */
const dayNumberToLongCount = (dayNumber: number): LongCount => {
    assertDayNumber(dayNumber);
    const result = {} as LongCount;
    let days = dayNumber;
    for (const period of writtenPeriods) {
        result[period] = Math.floor(days / periodDays[period]);
        days -= result[period] * periodDays[period];
    }
    return result;
};

/**
 * Converts a Long Count date to a day number. Missing periods are zero.
 * @throws {MayanDateError} A period is out of its range.
 */
const longCountToDayNumber = (longCount: Partial<LongCount>) => {
    let dayNumber = 0;
    for (const period of longCountPeriods) {
        const value = longCount[period] ?? 0;
        if (!Number.isInteger(value) || value < 0 || value >= periodSizes[period]) {
            throw new MayanDateError(`The ${period} must be an integer between 0 and ${periodSizes[period] - 1}.`);
        }
        dayNumber += value * periodDays[period];
    }
    return dayNumber;
};

/**
 * Parses a Long Count date written with dots, e.g. `13.0.0.0.0` or `1.0.0.0.0.0` (the last number is the k'in).
 * Accepts 1 to 9 numbers; spaces around the numbers are ignored.
 * @throws {MayanDateError} The text is not a valid Long Count date.
 */
const parseLongCount = (text: string): LongCount => {
    const parts = text.trim().split(".");
    if (parts.length > writtenPeriods.length || parts.some(p => !/^\s*\d+\s*$/.test(p))) {
        throw new MayanDateError(`Invalid Long Count date: '${text}'.`);
    }
    const values = parts.map(p => Number.parseInt(p, 10)).reverse();
    const longCount: Partial<LongCount> = {};
    for (const [index, value] of values.entries()) {
        longCount[longCountPeriods[index]] = value;
    }
    return dayNumberToLongCount(longCountToDayNumber(longCount));
};

/**
 * Formats a Long Count date with dots. The short form has the five classic periods (b'ak'tun to k'in) plus any
 * higher period that is not zero; the long form has all nine periods.
 */
const formatLongCount = (longCount: LongCount, long = false) => {
    let periods = writtenPeriods;
    if (!long) {
        const firstNonZero = writtenPeriods.findIndex(p => longCount[p] !== 0);
        const firstShort = writtenPeriods.indexOf(shortPeriods[0]);
        periods = writtenPeriods.slice(firstNonZero === -1 ? firstShort : Math.min(firstNonZero, firstShort));
    }
    return periods.map(p => longCount[p]).join(".");
};

export type { LongCount };
export {
    assertDayNumber,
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
};
