/**
 * Localized month and weekday names from `Intl.DateTimeFormat`. The dates themselves are formatted with i18next
 * (see `date.format`), because `Intl` cannot show years before the common era reliably.
 */

/** Gets the stand-alone name of a month (1-12), e.g. "December" / "joulukuu". */
const getMonthName = (language: string, month: number) =>
    new Intl.DateTimeFormat(language, { month: "long", timeZone: "UTC" }).format(
        new Date(Date.UTC(2000, month - 1, 1))
    );

/** Gets the name of a month (1-12) as written with a day, e.g. "December" / "joulukuuta". */
const getMonthNameInDate = (language: string, month: number) =>
    new Intl.DateTimeFormat(language, { month: "long", day: "numeric", timeZone: "UTC" })
        .formatToParts(new Date(Date.UTC(2000, month - 1, 1)))
        .find(part => part.type === "month")?.value ?? getMonthName(language, month);

/** Gets the name of a weekday: 0 is Sunday, 6 is Saturday. */
const getWeekdayName = (language: string, weekday: number) =>
    new Intl.DateTimeFormat(language, { weekday: "long", timeZone: "UTC" }).format(
        // 4 January 1970 was a Sunday.
        new Date(Date.UTC(1970, 0, 4 + weekday))
    );

export { getMonthName, getMonthNameInDate, getWeekdayName };
