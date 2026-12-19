/**
 * The correlations between the Maya Long Count and the Julian Day Number (JDN): the JDN of the Maya creation date
 * 0.0.0.0.0 (13.0.0.0.0) 4 Ajaw 8 Kumk'u. The list is the one on the English Wikipedia (Maya calendar,
 * "Correlations between Western calendars and the Long Count").
 */

/** A correlation constant with its name. */
type Correlation = {
    /** A stable identifier of the correlation. */
    id: string;
    /** The name of the correlation (usually its authors). */
    name: string;
    /** The Julian Day Number of the Long Count date 0.0.0.0.0. */
    jdn: number;
};

/** The known correlations, in ascending order of the JDN. */
const correlations: readonly Correlation[] = [
    { id: "bowditch", name: "Bowditch", jdn: 394483 },
    { id: "willson", name: "Willson", jdn: 438906 },
    { id: "smiley", name: "Smiley", jdn: 482699 },
    { id: "makemson", name: "Makemson", jdn: 489138 },
    { id: "modifiedSpinden", name: "Modified Spinden", jdn: 489383 },
    { id: "spinden", name: "Spinden", jdn: 489384 },
    { id: "teeple", name: "Teeple", jdn: 492622 },
    { id: "dinsmoor", name: "Dinsmoor", jdn: 497879 },
    { id: "minus4CR", name: "−4CR", jdn: 508363 },
    { id: "minus2CR", name: "−2CR", jdn: 546323 },
    { id: "stock", name: "Stock", jdn: 556408 },
    { id: "goodman", name: "Goodman", jdn: 584280 },
    { id: "martinezHernandez", name: "Martinez–Hernandez", jdn: 584281 },
    { id: "gmt", name: "GMT (Goodman–Martinez–Thompson)", jdn: 584283 },
    { id: "modifiedThompson1", name: "Modified Thompson 1", jdn: 584284 },
    { id: "thompsonLounsbury", name: "Thompson (Lounsbury)", jdn: 584285 },
    { id: "pogo", name: "Pogo", jdn: 588626 },
    { id: "plus2CR", name: "+2CR", jdn: 622243 },
    { id: "bohmBohm", name: "Böhm & Böhm", jdn: 622261 },
    { id: "kreichgauer", name: "Kreichgauer", jdn: 626927 },
    { id: "plus4CR", name: "+4CR", jdn: 660203 },
    { id: "fuls", name: "Fuls, et al.", jdn: 660208 },
    { id: "hochleitner", name: "Hochleitner", jdn: 674265 },
    { id: "schultz", name: "Schultz", jdn: 677723 },
    { id: "escalonaRamos", name: "Escalona–Ramos", jdn: 679108 },
    { id: "vaillant", name: "Vaillant", jdn: 679183 },
    { id: "weitzel", name: "Weitzel", jdn: 774078 },
];

/** The JDN of the Goodman–Martinez–Thompson correlation, the one most Mayanists use. */
const gmtCorrelation = 584283;

/** Gets the correlation with the given JDN, or `undefined` for a custom value. */
const findCorrelation = (jdn: number) => correlations.find(c => c.jdn === jdn);

export type { Correlation };
export { correlations, findCorrelation, gmtCorrelation };
