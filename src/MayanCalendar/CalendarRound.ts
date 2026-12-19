/**
 * The Calendar Round: the 260-day Tzolk'in, the 365-day Haab' and the nine Lords of the Night. All of them are
 * computed from the day number (days since the creation date 0.0.0.0.0, which is 4 Ajaw 8 Kumk'u, G9).
 */
import { assertDayNumber } from "./LongCount.ts";
import { MayanDateError } from "./MayanDateError.ts";
import { haabMonthNames, tzolkinDayNames } from "./Names.ts";

/** A Tzolk'in date, e.g. 4 Ajaw. */
type TzolkinDate = {
    /** The day number, 1-13. */
    number: number;
    /** The index of the day name, 0 (Imix') to 19 (Ajaw). */
    dayIndex: number;
    /** The day name. */
    name: string;
};

/** A Haab' date, e.g. 8 Kumk'u. */
type HaabDate = {
    /** The day of the month, 0 (the "seating" of the month) to 19 (0 to 4 in Wayeb'). */
    day: number;
    /** The index of the month, 0 (Pop) to 18 (Wayeb'). */
    monthIndex: number;
    /** The month name. */
    month: string;
};

/** The modulo that is never negative. */
const mod = (value: number, divisor: number) => ((value % divisor) + divisor) % divisor;

/** The position of the creation date in the Haab': 8 Kumk'u is day 17 * 20 + 8 of the year. */
const haabEpoch = 17 * 20 + 8;

/** Gets the Tzolk'in date of a day number. */
const tzolkin = (dayNumber: number): TzolkinDate => {
    assertDayNumber(dayNumber);
    const dayIndex = mod(dayNumber + 19, 20);
    return { number: mod(dayNumber + 3, 13) + 1, dayIndex, name: tzolkinDayNames[dayIndex] };
};

/** Gets the Haab' date of a day number. */
const haab = (dayNumber: number): HaabDate => {
    assertDayNumber(dayNumber);
    const position = mod(dayNumber + haabEpoch, 365);
    const monthIndex = Math.floor(position / 20);
    return { day: position % 20, monthIndex, month: haabMonthNames[monthIndex] };
};

/** Gets the Lord of the Night (G1-G9) of a day number as a number 1-9. */
const lordOfTheNight = (dayNumber: number) => {
    assertDayNumber(dayNumber);
    return mod(dayNumber - 1, 9) + 1;
};

/** Gets the position (0-259) of a Tzolk'in date in the 260-day cycle that starts with 1 Imix'. */
const tzolkinPosition = (number: number, dayIndex: number) => {
    if (!Number.isInteger(number) || number < 1 || number > 13) {
        throw new MayanDateError("The Tzolk'in number must be between 1 and 13.");
    }
    if (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex > 19) {
        throw new MayanDateError("The Tzolk'in day index must be between 0 and 19.");
    }
    // The position p satisfies p ≡ number - 1 (mod 13) and p ≡ dayIndex (mod 20); 40 ≡ 1 (mod 13), 40 ≡ 0 (mod 20).
    return mod(dayIndex + 40 * mod(number - 1 - dayIndex, 13), 260);
};

/**
 * Finds the first day number at or after `from` with the given Tzolk'in and Haab' dates, or `null` when the
 * combination never occurs (only a quarter of the combinations exist in the Calendar Round of 18 980 days).
 */
const findCalendarRound = (
    from: number,
    tzolkinDate: TzolkinDate | Omit<TzolkinDate, "name">,
    haabDate: Omit<HaabDate, "month">
) => {
    assertDayNumber(from);
    const { day, monthIndex } = haabDate;
    if (!Number.isInteger(monthIndex) || monthIndex < 0 || monthIndex > 18) {
        throw new MayanDateError("The Haab' month index must be between 0 and 18.");
    }
    if (!Number.isInteger(day) || day < 0 || day > (monthIndex === 18 ? 4 : 19)) {
        throw new MayanDateError("The Haab' day is out of range.");
    }
    const tzolkinTarget = tzolkinPosition(tzolkinDate.number, tzolkinDate.dayIndex);
    const haabTarget = monthIndex * 20 + day;
    // Walk the Haab' matches (every 365 days) until the Tzolk'in matches too: at most 52 steps.
    const firstHaab = from + mod(haabTarget - haabEpoch - from, 365);
    for (let step = 0; step < 52; step++) {
        const candidate = firstHaab + step * 365;
        const t = tzolkin(candidate);
        if (tzolkinPosition(t.number, t.dayIndex) === tzolkinTarget) {
            return candidate;
        }
    }
    return null;
};

export type { HaabDate, TzolkinDate };
export { findCalendarRound, haab, lordOfTheNight, tzolkin, tzolkinPosition };
