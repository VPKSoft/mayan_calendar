/**
 * The names used by the Maya calendar, in the modern orthography (Academia de Lenguas Mayas de Guatemala) that the
 * English Wikipedia uses. The names are not translated: they are the same in every language.
 */

/** The 20 day names of the Tzolk'in, from Imix' (1) to Ajaw (20). */
const tzolkinDayNames = [
    "Imix'",
    "Ik'",
    "Ak'b'al",
    "K'an",
    "Chikchan",
    "Kimi",
    "Manik'",
    "Lamat",
    "Muluk",
    "Ok",
    "Chuwen",
    "Eb'",
    "B'en",
    "Ix",
    "Men",
    "K'ib'",
    "Kab'an",
    "Etz'nab'",
    "Kawak",
    "Ajaw",
] as const;

/** The 19 month names of the Haab': 18 months of 20 days and the 5 days of Wayeb'. */
const haabMonthNames = [
    "Pop",
    "Wo'",
    "Sip",
    "Sotz'",
    "Sek",
    "Xul",
    "Yaxk'in'",
    "Mol",
    "Ch'en",
    "Yax",
    "Sak'",
    "Keh",
    "Mak",
    "K'ank'in",
    "Muwan'",
    "Pax",
    "K'ayab",
    "Kumk'u",
    "Wayeb'",
] as const;

/** The Long Count periods, from the smallest (k'in, one day) to the largest (alautun). */
const longCountPeriods = [
    "kin",
    "winal",
    "tun",
    "katun",
    "baktun",
    "piktun",
    "kalabtun",
    "kinchiltun",
    "alautun",
] as const;

/** A Long Count period. */
type LongCountPeriod = (typeof longCountPeriods)[number];

/** The written names of the Long Count periods. */
const longCountPeriodNames: Record<LongCountPeriod, string> = {
    kin: "K'in",
    winal: "Winal",
    tun: "Tun",
    katun: "K'atun",
    baktun: "B'ak'tun",
    piktun: "Piktun",
    kalabtun: "Kalabtun",
    kinchiltun: "K'inchiltun",
    alautun: "Alautun",
};

/** The name of the 260-day ritual calendar. */
const tzolkinName = "Tzolk'in";

/** The name of the 365-day "vague year" calendar. */
const haabName = "Haab'";

export type { LongCountPeriod };
export { haabMonthNames, haabName, longCountPeriodNames, longCountPeriods, tzolkinDayNames, tzolkinName };
