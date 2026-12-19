/**
 * The English UI texts. This is the reference language: every other language must have the same keys
 * (enforced by the {@link Translation} type). Plurals use the i18next `_one` / `_other` suffixes.
 */
const en = {
    common: {
        cancel: "Cancel",
        close: "Close",
        ok: "OK",
    },
    app: {
        darkMode: "Dark mode",
        settings: "Settings",
        about: "About",
    },
    settings: {
        title: "Settings",
        language: "Language",
        languageHint: "The language of the program.",
    },
    about: {
        title: "About - {{appName}}",
        version: "{{appName}} v{{version}}, Copyright © {{years}} {{holder}}",
        license: "License",
        sourceCode: "Source code",
        openApp: "Open {{appName}}",
        iconCredit: "App icon by {{author}} from",
        ok: "OK",
        glyphCredits: "Glyphs",
        dayGlyphs: "Tzolk'in day signs by {{author}} ({{license}}) from",
        monthGlyphs: "Haab' month signs by {{author}} ({{license}}) from",
        periodGlyphs: "Long Count period glyphs by {{author}} ({{license}}) from",
        lordGlyphs: "Lords of the Night (G1–G9) by {{author}} ({{license}}, not MIT) from",
        numerals:
            "The bar-and-dot numerals are drawn by this application. The kalabtun, k'inchiltun and alautun glyphs are artistic interpretations made with Microsoft Copilot; these periods have no historical glyphs.",
    },
    pwa: {
        newContent: "New content available, click on reload button to update.",
        reload: "Reload",
    },
    converter: {
        gregorian: "Gregorian date",
        gregorianHint: "Proleptic Gregorian calendar",
        day: "Day",
        month: "Month",
        year: "Year",
        era: "Era",
        longCount: "Maya Long Count",
        longCountText: "Long Count",
        longCountHint: "Numbers from the largest period to the k'in, separated by dots, e.g. 13.0.0.0.0.",
        extended: "Higher periods",
        extendedHint: "Show the piktun, kalabtun, k'inchiltun and alautun periods as well.",
        previousDay: "Previous day",
        today: "Today",
        nextDay: "Next day",
        correlation: "Correlation",
        correlationJdn: "Correlation as a Julian Day Number",
        correlationHint:
            "The Julian Day Number of the Maya creation date 0.0.0.0.0 (13.0.0.0.0). Most Mayanists use the GMT correlation 584283. Changing the correlation keeps the Maya date and moves the Gregorian date.",
        customCorrelation: "Custom",
        jdnPrefix: "JDN",
        errors: {
            beforeCreation: "The date is before the Maya creation date 0.0.0.0.0 (13.0.0.0.0).",
            afterEnd: "The date is after the last supported Long Count date.",
            invalidDate: "The date does not exist.",
            invalidLongCount: "Not a valid Long Count date: each number is 0–19, the winal 0–17, at most nine numbers.",
        },
    },
    inscription: {
        title: "Inscription",
        longCount: "Long Count",
        calendarRound: "Calendar Round",
        lordOfTheNight: "Lord of the Night",
        download: "Download as an image (PNG)",
        copy: "Copy the image to the clipboard",
        copyUnsupported: "This browser cannot copy images to the clipboard.",
        copied: "The inscription image was copied to the clipboard.",
        copyFailed: "Copying the image to the clipboard failed.",
        downloadFailed: "Creating the image failed.",
        interpretation: "a modern artistic interpretation, not a historical Maya glyph",
        interpretationNote:
            "The kalabtun, k'inchiltun and alautun glyphs are not real Maya glyphs: these periods were named by modern scholars and never written by the Maya. The pictures are artistic interpretations.",
    },
    details: {
        title: "Details",
        longCount: "Long Count (all periods)",
        tzolkin: "Tzolk'in",
        haab: "Haab'",
        lordOfTheNight: "Lord of the Night",
        gregorian: "Gregorian calendar",
        julian: "Julian calendar",
        jdn: "Julian Day Number",
        dayNumber: "Days since 0.0.0.0.0",
        correlation: "Correlation",
    },
    date: {
        format: "{{month}} {{day}}, {{year}} {{era}}",
        formatWithWeekday: "{{weekday}}, {{month}} {{day}}, {{year}} {{era}}",
        ce: "CE",
        bce: "BCE",
    },
};

/** Makes every leaf of a translation tree a plain string, so other languages can have any text. */
type DeepString<T> = { [K in keyof T]: T[K] extends string ? string : DeepString<T[K]> };

/** The shape every language must have. */
type Translation = DeepString<typeof en>;

export type { Translation };
export { en };
