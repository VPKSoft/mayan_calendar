import {
    faArrowRightArrowLeft,
    faCalendarDay,
    faChevronLeft,
    faChevronRight,
    faCopy,
    faDownload,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button, Card, Descriptions, Form, Input, InputNumber, Select, Space, Switch, Tooltip } from "antd";
import classNames from "classnames";
import * as React from "react";
import { useTranslation } from "react-i18next";
import { styled } from "styled-components";
import { Inscription } from "../Components/Inscription.tsx";
import { useNotify } from "../Hooks/Notify.ts";
import {
    type CalendarDate,
    correlations,
    daysInMonth,
    type EraYear,
    findCorrelation,
    fromEraYear,
    gmtCorrelation,
    gregorianToJdn,
    isValidCalendarDate,
    type LongCountPeriod,
    longCountPeriodNames,
    longCountToDayNumber,
    MayanDate,
    MayanDateError,
    maxDayNumber,
    parseLongCount,
    periodSizes,
    shortPeriods,
    toEraYear,
    writtenPeriods,
} from "../MayanCalendar/Index.ts";
import type { BaseProps } from "../Types/BaseTypes.ts";
import { getMonthName, getMonthNameInDate, getWeekdayName } from "../Utilities/DateNames.ts";
import { canCopyImage, copyPng, downloadPng, inscriptionFileName } from "../Utilities/ImageExport.ts";
import { useLocalStorage } from "../Utilities/UseLocalStorage.tsx";

/** The Gregorian date being edited: the fields can be empty while the user types. */
type GregorianFields = {
    year: number | null;
    era: EraYear["era"];
    month: number;
    day: number | null;
};

/** The kind of error an editor shows. */
type EditorError = "beforeCreation" | "afterEnd" | "invalidDate" | "invalidLongCount" | null;

/** The editor that changed the date; it keeps its own text while the other editors follow. */
type Source = "gregorian" | "longCount" | "other";

const toFields = (date: CalendarDate): GregorianFields => {
    const { year, era } = toEraYear(date.year);
    return { year, era, month: date.month, day: date.day };
};

/** Gets the Maya date for the edited Gregorian fields, or the error to show. */
const fromFields = (fields: GregorianFields, correlation: number): MayanDate | EditorError => {
    if (fields.year === null || fields.day === null) {
        return "invalidDate";
    }
    const date = { year: fromEraYear({ year: fields.year, era: fields.era }), month: fields.month, day: fields.day };
    if (!isValidCalendarDate(date)) {
        return "invalidDate";
    }
    let jdn: number;
    try {
        jdn = gregorianToJdn(date);
    } catch (error) {
        if (error instanceof MayanDateError) {
            return "beforeCreation"; // Before the Julian Day Number 0, so long before 0.0.0.0.0.
        }
        throw error;
    }
    const dayNumber = jdn - correlation;
    if (dayNumber < 0) {
        return "beforeCreation";
    }
    return dayNumber > maxDayNumber ? "afterEnd" : new MayanDate(dayNumber, correlation);
};

/** The periods of the Long Count editor, from the largest down. */
const editorPeriods = (extended: boolean): readonly LongCountPeriod[] => (extended ? writtenPeriods : shortPeriods);

/**
 * The converter: a Gregorian date and a Maya Long Count date that follow each other, the correlation, the
 * inscription with the glyphs and the details (Calendar Round, Lord of the Night, Julian Day Number).
 */
let ConverterView = ({ className }: BaseProps) => {
    const { t, i18n } = useTranslation();
    const [notifyContext, notify] = useNotify();
    const inscriptionRef = React.useRef<HTMLDivElement>(null);
    const [exporting, setExporting] = React.useState<"download" | "copy" | null>(null);
    const language = i18n.language;
    const [setItem, , getItem] = useLocalStorage();

    const [correlation, setCorrelation] = React.useState<number>(() => {
        const stored = getItem<number>("correlation", gmtCorrelation);
        return Number.isInteger(stored) && stored >= 0 ? stored : gmtCorrelation;
    });
    const [extended, setExtended] = React.useState<boolean>(() => getItem<boolean>("extendedLongCount", false));
    const [date, setDate] = React.useState(() => MayanDate.today(correlation));

    const [gregorian, setGregorian] = React.useState<GregorianFields>(() => toFields(date.gregorian));
    const [gregorianError, setGregorianError] = React.useState<EditorError>(null);
    const [longCountText, setLongCountText] = React.useState(() => date.toString(extended));
    const [longCountError, setLongCountError] = React.useState<EditorError>(null);

    React.useEffect(() => setItem("correlation", correlation), [correlation, setItem]);
    React.useEffect(() => setItem("extendedLongCount", extended), [extended, setItem]);

    /** Shows a new date in every editor but the one it came from. */
    const applyDate = React.useCallback(
        (value: MayanDate, source: Source) => {
            setDate(value);
            if (source !== "gregorian") {
                setGregorian(toFields(value.gregorian));
                setGregorianError(null);
            }
            if (source !== "longCount") {
                setLongCountText(value.toString(extended));
                setLongCountError(null);
            }
        },
        [extended]
    );

    // Gregorian editor
    const onGregorianChange = React.useCallback(
        (change: Partial<GregorianFields>) => {
            const fields = { ...gregorian, ...change };
            // Keep the day in the month: 31 January → February gives the last day of February.
            if (fields.year !== null && fields.day !== null) {
                const year = fromEraYear({ year: fields.year, era: fields.era });
                fields.day = Math.min(fields.day, daysInMonth(year, fields.month));
            }
            setGregorian(fields);
            const result = fromFields(fields, correlation);
            if (result instanceof MayanDate) {
                setGregorianError(null);
                applyDate(result, "gregorian");
            } else {
                setGregorianError(result);
            }
        },
        [gregorian, correlation, applyDate]
    );

    // Long Count editor: the text field
    const onLongCountTextChange = React.useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const text = event.target.value;
            setLongCountText(text);
            try {
                applyDate(MayanDate.fromLongCount(parseLongCount(text), correlation), "longCount");
                setLongCountError(null);
            } catch (error) {
                if (!(error instanceof MayanDateError)) {
                    throw error;
                }
                setLongCountError("invalidLongCount");
            }
        },
        [correlation, applyDate]
    );

    // Long Count editor: one number per period
    const onPeriodChange = React.useCallback(
        (period: LongCountPeriod, value: number | null) => {
            if (value === null) {
                return;
            }
            const dayNumber = longCountToDayNumber({ ...date.longCount, [period]: value });
            applyDate(new MayanDate(dayNumber, correlation), "other");
        },
        [date, correlation, applyDate]
    );

    const addDays = React.useCallback(
        (days: number) => {
            const dayNumber = date.dayNumber + days;
            if (dayNumber >= 0 && dayNumber <= maxDayNumber) {
                applyDate(date.addDays(days), "other");
            }
        },
        [date, applyDate]
    );

    const showToday = React.useCallback(
        () => applyDate(MayanDate.today(correlation), "other"),
        [correlation, applyDate]
    );

    // The correlation moves the western date; the Maya date stays.
    const onCorrelationChange = React.useCallback(
        (value: number | null) => {
            if (value === null || !Number.isInteger(value) || value < 0) {
                return;
            }
            setCorrelation(value);
            applyDate(date.withCorrelation(value), "other");
        },
        [date, applyDate]
    );

    const onExtendedChange = React.useCallback(
        (checked: boolean) => {
            setExtended(checked);
            setLongCountText(date.toString(checked));
            setLongCountError(null);
        },
        [date]
    );

    const formatDate = React.useCallback(
        (value: CalendarDate, weekday?: number) => {
            const { year, era } = toEraYear(value.year);
            const params = {
                day: value.day,
                month: getMonthNameInDate(language, value.month),
                year,
                era: t(era === "CE" ? "date.ce" : "date.bce"),
            };
            return weekday === undefined
                ? t("date.format", params)
                : t("date.formatWithWeekday", { ...params, weekday: getWeekdayName(language, weekday) });
        },
        [language, t]
    );

    const errorText = (error: EditorError) => (error ? t(`converter.errors.${error}`) : undefined);

    const monthOptions = React.useMemo(
        () => Array.from({ length: 12 }, (_, i) => ({ value: i + 1, label: getMonthName(language, i + 1) })),
        [language]
    );

    // Inscription image: download as PNG or copy to the clipboard
    const exportInscription = React.useCallback(
        async (kind: "download" | "copy") => {
            const element = inscriptionRef.current;
            if (!element) {
                return;
            }
            setExporting(kind);
            try {
                if (kind === "download") {
                    await downloadPng(element, inscriptionFileName(date.toString()));
                } else {
                    await copyPng(element);
                    notify("success", t("inscription.copied"));
                }
            } catch {
                notify("error", t(kind === "download" ? "inscription.downloadFailed" : "inscription.copyFailed"));
            } finally {
                setExporting(null);
            }
        },
        [date, notify, t]
    );

    const knownCorrelation = findCorrelation(correlation);
    const correlationOptions = React.useMemo(
        () => [
            ...correlations.map(c => ({ value: c.jdn, label: `${c.name} (${c.jdn})` })),
            ...(knownCorrelation
                ? []
                : [{ value: correlation, label: `${t("converter.customCorrelation")} (${correlation})` }]),
        ],
        [knownCorrelation, correlation, t]
    );

    const gregorianYear = gregorian.year === null ? null : fromEraYear({ year: gregorian.year, era: gregorian.era });
    const tzolkin = date.tzolkin;
    const haab = date.haab;

    return (
        <div className={classNames(ConverterView.name, className)}>
            {notifyContext}
            <div className="ConverterView-editors">
                <Card
                    className="ConverterView-card"
                    title={t("converter.gregorian")}
                    extra={<span className="ConverterView-hint">{t("converter.gregorianHint")}</span>}
                >
                    <Form layout="vertical">
                        <Form.Item
                            validateStatus={gregorianError ? "error" : undefined}
                            help={errorText(gregorianError)}
                            className="ConverterView-formItem"
                        >
                            <Space wrap className="ConverterView-gregorian">
                                <Form.Item label={t("converter.day")} className="ConverterView-inline">
                                    <InputNumber
                                        aria-label={t("converter.day")}
                                        min={1}
                                        max={gregorianYear === null ? 31 : daysInMonth(gregorianYear, gregorian.month)}
                                        precision={0}
                                        value={gregorian.day}
                                        onChange={day => onGregorianChange({ day })}
                                        className="ConverterView-day"
                                    />
                                </Form.Item>
                                <Form.Item label={t("converter.month")} className="ConverterView-inline">
                                    <Select
                                        aria-label={t("converter.month")}
                                        value={gregorian.month}
                                        options={monthOptions}
                                        onChange={month => onGregorianChange({ month })}
                                        className="ConverterView-month"
                                    />
                                </Form.Item>
                                <Form.Item label={t("converter.year")} className="ConverterView-inline">
                                    <InputNumber
                                        aria-label={t("converter.year")}
                                        min={1}
                                        max={9_999_999}
                                        precision={0}
                                        value={gregorian.year}
                                        onChange={year => onGregorianChange({ year })}
                                        className="ConverterView-year"
                                    />
                                </Form.Item>
                                <Form.Item label={t("converter.era")} className="ConverterView-inline">
                                    <Select
                                        aria-label={t("converter.era")}
                                        value={gregorian.era}
                                        options={[
                                            { value: "CE", label: t("date.ce") },
                                            { value: "BCE", label: t("date.bce") },
                                        ]}
                                        onChange={era => onGregorianChange({ era })}
                                        className="ConverterView-era"
                                    />
                                </Form.Item>
                            </Space>
                        </Form.Item>
                    </Form>
                    <div className="ConverterView-result">{formatDate(date.gregorian, date.weekday)}</div>
                </Card>

                <div className="ConverterView-swap" aria-hidden>
                    <FontAwesomeIcon icon={faArrowRightArrowLeft} />
                </div>

                <Card
                    className="ConverterView-card"
                    title={t("converter.longCount")}
                    extra={
                        <Tooltip title={t("converter.extendedHint")}>
                            <Space size="small">
                                <span className="ConverterView-hint">{t("converter.extended")}</span>
                                <Switch
                                    size="small"
                                    checked={extended}
                                    onChange={onExtendedChange}
                                    aria-label={t("converter.extended")}
                                />
                            </Space>
                        </Tooltip>
                    }
                >
                    <Form layout="vertical">
                        <Form.Item
                            label={t("converter.longCountText")}
                            validateStatus={longCountError ? "error" : undefined}
                            help={errorText(longCountError) ?? t("converter.longCountHint")}
                            className="ConverterView-formItem"
                        >
                            <Input
                                aria-label={t("converter.longCountText")}
                                value={longCountText}
                                onChange={onLongCountTextChange}
                                inputMode="decimal"
                                className="ConverterView-longCountText"
                            />
                        </Form.Item>
                        <div className="ConverterView-periods">
                            {editorPeriods(extended).map(period => (
                                <Form.Item
                                    key={period}
                                    label={longCountPeriodNames[period]}
                                    className="ConverterView-inline"
                                >
                                    <InputNumber
                                        aria-label={longCountPeriodNames[period]}
                                        min={0}
                                        max={periodSizes[period] - 1}
                                        precision={0}
                                        value={date.longCount[period]}
                                        onChange={value => onPeriodChange(period, value)}
                                        className="ConverterView-period"
                                    />
                                </Form.Item>
                            ))}
                        </div>
                    </Form>
                    <div className="ConverterView-result">{`${date.toString(extended)}  ${date.calendarRound}`}</div>
                </Card>
            </div>

            <div className="ConverterView-navigation">
                <Button icon={<FontAwesomeIcon icon={faChevronLeft} />} onClick={() => addDays(-1)}>
                    {t("converter.previousDay")}
                </Button>
                <Button type="primary" icon={<FontAwesomeIcon icon={faCalendarDay} />} onClick={showToday}>
                    {t("converter.today")}
                </Button>
                <Button icon={<FontAwesomeIcon icon={faChevronRight} />} iconPlacement="end" onClick={() => addDays(1)}>
                    {t("converter.nextDay")}
                </Button>
            </div>

            <Card className="ConverterView-card" title={t("converter.correlation")}>
                <Form layout="vertical">
                    <Form.Item extra={t("converter.correlationHint")} className="ConverterView-formItem">
                        <Space wrap>
                            <Select
                                aria-label={t("converter.correlation")}
                                value={correlation}
                                options={correlationOptions}
                                onChange={onCorrelationChange}
                                showSearch={{ optionFilterProp: "label" }}
                                className="ConverterView-correlation"
                            />
                            <InputNumber
                                aria-label={t("converter.correlationJdn")}
                                prefix={t("converter.jdnPrefix")}
                                min={0}
                                precision={0}
                                value={correlation}
                                onChange={onCorrelationChange}
                                className="ConverterView-correlationJdn"
                            />
                        </Space>
                    </Form.Item>
                </Form>
            </Card>

            <div className="ConverterView-output">
                <Card
                    className="ConverterView-card ConverterView-inscription"
                    title={t("inscription.title")}
                    extra={
                        <Space size="small">
                            <Tooltip title={t("inscription.download")}>
                                <Button
                                    icon={<FontAwesomeIcon icon={faDownload} />}
                                    aria-label={t("inscription.download")}
                                    loading={exporting === "download"}
                                    disabled={exporting !== null}
                                    onClick={() => void exportInscription("download")}
                                />
                            </Tooltip>
                            <Tooltip title={canCopyImage() ? t("inscription.copy") : t("inscription.copyUnsupported")}>
                                <Button
                                    icon={<FontAwesomeIcon icon={faCopy} />}
                                    aria-label={t("inscription.copy")}
                                    loading={exporting === "copy"}
                                    disabled={exporting !== null || !canCopyImage()}
                                    onClick={() => void exportInscription("copy")}
                                />
                            </Tooltip>
                        </Space>
                    }
                >
                    <div ref={inscriptionRef}>
                        <Inscription date={date} extended={extended} />
                    </div>
                </Card>
                <Card className="ConverterView-card ConverterView-details" title={t("details.title")}>
                    <Descriptions column={1} size="small" bordered>
                        <Descriptions.Item label={t("details.longCount")}>{date.toString(true)}</Descriptions.Item>
                        <Descriptions.Item
                            label={t("details.tzolkin")}
                        >{`${tzolkin.number} ${tzolkin.name}`}</Descriptions.Item>
                        <Descriptions.Item label={t("details.haab")}>{`${haab.day} ${haab.month}`}</Descriptions.Item>
                        <Descriptions.Item label={t("details.lordOfTheNight")}>
                            {`G${date.lordOfTheNight}`}
                        </Descriptions.Item>
                        <Descriptions.Item label={t("details.gregorian")}>
                            {formatDate(date.gregorian, date.weekday)}
                        </Descriptions.Item>
                        <Descriptions.Item label={t("details.julian")}>{formatDate(date.julian)}</Descriptions.Item>
                        <Descriptions.Item label={t("details.jdn")}>{date.jdn}</Descriptions.Item>
                        <Descriptions.Item label={t("details.dayNumber")}>{date.dayNumber}</Descriptions.Item>
                        <Descriptions.Item label={t("details.correlation")}>
                            {`${knownCorrelation?.name ?? t("converter.customCorrelation")} (${correlation})`}
                        </Descriptions.Item>
                    </Descriptions>
                </Card>
            </div>
        </div>
    );
};

ConverterView = styled(ConverterView)`
    display: flex;
    flex-direction: column;
    gap: 12px;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    .ConverterView-editors {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        gap: 12px;
        align-items: stretch;
    }
    .ConverterView-swap {
        align-self: center;
        font-size: 22px;
        opacity: 0.6;
    }
    .ConverterView-hint {
        font-size: 12px;
        opacity: 0.7;
    }
    .ConverterView-formItem {
        margin-bottom: 8px;
    }
    .ConverterView-inline {
        margin-bottom: 0;
    }
    .ConverterView-gregorian {
        align-items: flex-end;
    }
    .ConverterView-day {
        width: 80px;
    }
    .ConverterView-month {
        width: 150px;
    }
    .ConverterView-year {
        width: 120px;
    }
    .ConverterView-era {
        width: 90px;
    }
    .ConverterView-longCountText {
        font-family: monospace;
        font-size: 16px;
    }
    .ConverterView-periods {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }
    .ConverterView-period {
        width: 76px;
    }
    .ConverterView-result {
        margin-top: 8px;
        font-weight: 600;
        white-space: pre-wrap;
    }
    .ConverterView-navigation {
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
    }
    .ConverterView-correlation {
        min-width: 300px;
    }
    .ConverterView-correlationJdn {
        width: 160px;
    }
    .ConverterView-output {
        display: grid;
        grid-template-columns: 3fr 2fr;
        gap: 12px;
        align-items: start;
    }
    @media (max-width: 900px) {
        .ConverterView-editors,
        .ConverterView-output {
            grid-template-columns: 1fr;
        }
        .ConverterView-swap {
            justify-self: center;
            transform: rotate(90deg);
        }
    }
`;

export { ConverterView };
