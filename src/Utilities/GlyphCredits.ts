/** The credit of a set of glyph images (see README.md, "Credits", for every file). */
type GlyphCredit = {
    /** The i18n key of the credit text in the About dialog. */
    key: "about.dayGlyphs" | "about.monthGlyphs" | "about.periodGlyphs" | "about.lordGlyphs";
    /** The author of the images. */
    author: string;
    /** The license name. */
    license: string;
    /** The URL of the license, if it has one. */
    licenseUrl?: string;
    /** The name of the source. */
    source: string;
    /** The URL of the source. */
    url: string;
};

/** The credits of the glyph images in `src/Images/Glyphs`. The Lords of the Night are CC BY-SA 4.0, unlike the code. */
const glyphCredits: readonly GlyphCredit[] = [
    {
        key: "about.dayGlyphs",
        author: "CJLL Wright",
        license: "CC BY 2.5",
        licenseUrl: "https://creativecommons.org/licenses/by/2.5/",
        source: "Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:MAYA-g-log-cal-D01-Imix.png",
    },
    {
        key: "about.monthGlyphs",
        author: "Sylvanus Griswold Morley (1905)",
        license: "public domain",
        source: "Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:1_pop.png",
    },
    {
        key: "about.periodGlyphs",
        author: "Japf",
        license: "public domain",
        source: "Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:Maya-Baktun.png",
    },
    {
        key: "about.lordGlyphs",
        author: "HERVE GALLET, adapted by Piquito veloz",
        license: "CC BY-SA 4.0",
        licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
        source: "Wikimedia Commons",
        url: "https://commons.wikimedia.org/wiki/File:G1_lord_of_the_night.png",
    },
];

export type { GlyphCredit };
export { glyphCredits };
