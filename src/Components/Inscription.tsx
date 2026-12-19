import classNames from "classnames";
import { useTranslation } from "react-i18next";
import { styled } from "styled-components";
import { type LongCountPeriod, longCountPeriodNames, type MayanDate, shortPeriods } from "../MayanCalendar/Index.ts";
import type { BaseProps } from "../Types/BaseTypes.ts";
import { getDayGlyph, getLordGlyph, getMonthGlyph, getPeriodGlyph, interpretedPeriods } from "../Utilities/Glyphs.ts";
import { MayaNumeral } from "./MayaNumeral.tsx";

/** The props for the {@link Inscription} component. */
type InscriptionProps = {
    /** The date to show. */
    date: MayanDate;
    /** A value indicating whether to show all nine Long Count periods instead of the classic five. */
    extended: boolean;
} & BaseProps;

/** The higher periods, written before b'ak'tun. */
const higherPeriods: readonly LongCountPeriod[] = ["alautun", "kinchiltun", "kalabtun", "piktun"];

/** A glyph image, or a framed name when there is no image. */
const GlyphImage = ({ src, name, title }: { src: string | undefined; name: string; title?: string }) =>
    src ? (
        <img className="Inscription-glyph" src={src} alt={name} title={title ?? name} />
    ) : (
        <div className="Inscription-glyph Inscription-glyph-missing" title={name}>
            {name}
        </div>
    );

/** One block of the inscription: a numeral (if any), a glyph and a caption. */
const Block = ({
    value,
    src,
    name,
    caption,
    note,
}: {
    value?: number;
    src: string | undefined;
    name: string;
    caption: string;
    /** A note shown as the glyph's tooltip; the caption gets an asterisk that refers to it. */
    note?: string;
}) => (
    <div className={classNames("Inscription-block", { "Inscription-block-glyphOnly": value === undefined })}>
        {value !== undefined && <MayaNumeral className="Inscription-numeral" value={value} size={52} label={caption} />}
        <GlyphImage src={src} name={name} title={note ? `${name}: ${note}` : undefined} />
        <div className="Inscription-caption">{note ? `${caption} *` : caption}</div>
    </div>
);

/**
 * Shows a date the way the Maya carved it on stelae: the Long Count periods from the largest down, each with a
 * bar-and-dot numeral and the period glyph, followed by the Tzolk'in and Haab' dates of the Calendar Round and the
 * Lord of the Night.
 */
let Inscription = ({ className, date, extended }: InscriptionProps) => {
    const { t } = useTranslation();
    const longCount = date.longCount;
    const tzolkin = date.tzolkin;
    const haab = date.haab;

    // Show the higher periods when asked, or when one of them is not zero (the short form would hide it).
    const firstHigher = higherPeriods.findIndex(p => longCount[p] !== 0);
    const periods = [
        ...(extended ? higherPeriods : firstHigher === -1 ? [] : higherPeriods.slice(firstHigher)),
        ...shortPeriods,
    ];

    return (
        <div className={classNames(Inscription.name, className)} aria-label={t("inscription.title")}>
            <div className="Inscription-section">{t("inscription.longCount")}</div>
            <div className="Inscription-grid">
                {periods.map(period => (
                    <Block
                        key={period}
                        value={longCount[period]}
                        src={getPeriodGlyph(period)}
                        name={longCountPeriodNames[period]}
                        caption={`${longCount[period]} ${longCountPeriodNames[period]}`}
                        note={interpretedPeriods.includes(period) ? t("inscription.interpretation") : undefined}
                    />
                ))}
            </div>
            {periods.some(p => interpretedPeriods.includes(p)) && (
                <div className="Inscription-note" role="note">
                    {`* ${t("inscription.interpretationNote")}`}
                </div>
            )}
            <div className="Inscription-section">{t("inscription.calendarRound")}</div>
            <div className="Inscription-grid">
                <Block
                    value={tzolkin.number}
                    src={getDayGlyph(tzolkin.dayIndex)}
                    name={tzolkin.name}
                    caption={`${tzolkin.number} ${tzolkin.name}`}
                />
                <Block
                    value={haab.day}
                    src={getMonthGlyph(haab.monthIndex)}
                    name={haab.month}
                    caption={`${haab.day} ${haab.month}`}
                />
                <Block
                    src={getLordGlyph(date.lordOfTheNight)}
                    name={`G${date.lordOfTheNight}`}
                    caption={`G${date.lordOfTheNight} · ${t("inscription.lordOfTheNight")}`}
                />
            </div>
        </div>
    );
};

Inscription = styled(Inscription)`
    /* A limestone tablet with dark "ink", the same in the light and the dark theme. */
    background: linear-gradient(160deg, #efe4cc 0%, #e2d3b2 100%);
    color: #3b2c1c;
    border-radius: 12px;
    padding: 12px 16px 16px;
    box-shadow: inset 0 0 0 1px rgba(59, 44, 28, 0.25), inset 0 0 24px rgba(59, 44, 28, 0.15);
    .Inscription-section {
        font-size: 12px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        opacity: 0.75;
        margin: 4px 0 8px;
    }
    .Inscription-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 10px;
        margin-bottom: 8px;
    }
    .Inscription-block {
        display: grid;
        grid-template-columns: auto 1fr;
        grid-template-rows: auto auto;
        align-items: center;
        column-gap: 8px;
        padding: 6px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.35);
    }
    .Inscription-block-glyphOnly {
        grid-template-columns: 1fr;
    }
    .Inscription-block-glyphOnly .Inscription-caption {
        grid-column: 1;
    }
    .Inscription-numeral {
        justify-self: center;
    }
    .Inscription-glyph {
        width: 64px;
        height: 64px;
        object-fit: contain;
        mix-blend-mode: multiply;
        justify-self: center;
    }
    .Inscription-glyph-missing {
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        font-size: 12px;
        font-weight: 600;
        border: 2px solid currentColor;
        border-radius: 14px;
        mix-blend-mode: normal;
    }
    .Inscription-note {
        font-size: 12px;
        font-style: italic;
        margin: -2px 0 10px;
        opacity: 0.85;
    }
    .Inscription-caption {
        grid-column: 1 / span 2;
        text-align: center;
        font-size: 13px;
        font-weight: 600;
        margin-top: 4px;
    }
`;

export { Inscription };
