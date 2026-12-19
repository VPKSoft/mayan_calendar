import type { LongCountPeriod } from "../MayanCalendar/Index.ts";

/**
 * The glyph images (see README.md, "Credits"): the Tzolk'in day signs as `Days/DayNNName.png` (NN = 01 for Imix'
 * to 20 for Ajaw), the Haab' month signs as `Months/MonthNNName.png` (NN = 00 for Pop to 18 for Wayeb') and the
 * Long Count period glyphs as `Periods/<Period>.png` (`.svg` for kalabtun, k'inchiltun and alautun, see
 * {@link interpretedPeriods}) and the Lords of the Night as `Lords/G<N>.png` (CC BY-SA 4.0, see
 * `src/Images/Glyphs/Lords/LICENSE.md`).
 */
const dayGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Days/*.png", { eager: true, import: "default" });
const monthGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Months/*.png", { eager: true, import: "default" });
const lordGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Lords/*.png", { eager: true, import: "default" });
const periodGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Periods/*.{png,svg}", {
    eager: true,
    import: "default",
});

/** Finds the image whose file name starts with the prefix. */
const findGlyph = (files: Record<string, string>, prefix: string) =>
    Object.entries(files).find(([path]) => path.split("/").pop()?.startsWith(prefix))?.[1];

/** Gets the URL of the glyph of a Tzolk'in day (index 0 = Imix' to 19 = Ajaw), if there is one. */
const getDayGlyph = (dayIndex: number) => findGlyph(dayGlyphFiles, `Day${String(dayIndex + 1).padStart(2, "0")}`);

/** Gets the URL of the glyph of a Haab' month (index 0 = Pop to 18 = Wayeb'), if there is one. */
const getMonthGlyph = (monthIndex: number) => findGlyph(monthGlyphFiles, `Month${String(monthIndex).padStart(2, "0")}`);

/** Gets the URL of the glyph of a Long Count period, if there is one. */
const getPeriodGlyph = (period: LongCountPeriod) =>
    findGlyph(periodGlyphFiles, `${period[0].toUpperCase()}${period.slice(1)}.`);

/** Gets the URL of the glyph of a Lord of the Night (1-9 for G1-G9), if there is one. */
const getLordGlyph = (lord: number) => findGlyph(lordGlyphFiles, `G${lord}.`);

/**
 * The periods whose glyphs are modern artistic interpretations: these Mayanist periods have no historical glyphs, so
 * the inscription marks them as such.
 */
const interpretedPeriods: readonly LongCountPeriod[] = ["kalabtun", "kinchiltun", "alautun"];

export { getDayGlyph, getLordGlyph, getMonthGlyph, getPeriodGlyph, interpretedPeriods };
