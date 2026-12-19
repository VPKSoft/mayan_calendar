import type { LongCountPeriod } from "../MayanCalendar/Index.ts";

/**
 * The glyph images (see README.md, "Credits"): the Tzolk'in day signs as `Days/DayNNName.png` (NN = 01 for Imix'
 * to 20 for Ajaw), the Haab' month signs as `Months/MonthNNName.png` (NN = 00 for Pop to 18 for Wayeb') and the
 * Long Count period glyphs as `Periods/<Period>.png`.
 */
const dayGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Days/*.png", { eager: true, import: "default" });
const monthGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Months/*.png", { eager: true, import: "default" });
const periodGlyphFiles = import.meta.glob<string>("../Images/Glyphs/Periods/*.png", { eager: true, import: "default" });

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

export { getDayGlyph, getMonthGlyph, getPeriodGlyph };
