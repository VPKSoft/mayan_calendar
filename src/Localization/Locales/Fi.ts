import type { Translation } from "./En.ts";

/** The Finnish UI texts. Must have exactly the keys of the English texts. */
const fi: Translation = {
    common: {
        cancel: "Peruuta",
        close: "Sulje",
        ok: "OK",
    },
    app: {
        darkMode: "Tumma tila",
        settings: "Asetukset",
        about: "Tietoja",
    },
    settings: {
        title: "Asetukset",
        language: "Kieli",
        languageHint: "Ohjelman käyttöliittymän kieli.",
    },
    about: {
        title: "Tietoja - {{appName}}",
        version: "{{appName}} v{{version}}, Copyright © {{years}} {{holder}}",
        license: "Lisenssi",
        sourceCode: "Lähdekoodi",
        openApp: "Avaa {{appName}}",
        iconCredit: "Sovelluksen kuvake: {{author}}, lähde:",
        ok: "OK",
        glyphCredits: "Glyfit",
        dayGlyphs: "Tzolk'in-päivien merkit: {{author}} ({{license}}), lähde:",
        monthGlyphs: "Haab'-kuukausien merkit: {{author}} ({{license}}), lähde:",
        periodGlyphs: "Pitkän laskennan jaksojen glyfit: {{author}} ({{license}}), lähde:",
        lordGlyphs: "Yön herrat (G1–G9): {{author}} ({{license}}, ei MIT), lähde:",
        numerals:
            "Pylväs- ja pistenumerot piirtää tämä sovellus. Kalabtunin, k'inchiltunin ja alautunin glyfit ovat Microsoft Copilotilla tehtyjä taiteellisia tulkintoja; näillä jaksoilla ei ole historiallisia glyfejä.",
    },
    pwa: {
        newContent: "Uusi versio on saatavilla. Päivitä napsauttamalla Lataa uudelleen.",
        reload: "Lataa uudelleen",
    },
    converter: {
        gregorian: "Gregoriaaninen päivämäärä",
        gregorianHint: "Proleptinen gregoriaaninen kalenteri",
        day: "Päivä",
        month: "Kuukausi",
        year: "Vuosi",
        era: "Ajanlasku",
        longCount: "Mayojen pitkä laskenta",
        longCountText: "Pitkä laskenta",
        longCountHint: "Luvut suurimmasta jaksosta k'iniin pisteillä erotettuina, esim. 13.0.0.0.0.",
        extended: "Suuremmat jaksot",
        extendedHint: "Näytä myös jaksot piktun, kalabtun, k'inchiltun ja alautun.",
        previousDay: "Edellinen päivä",
        today: "Tänään",
        nextDay: "Seuraava päivä",
        correlation: "Korrelaatio",
        correlationJdn: "Korrelaatio juliaanisena päivänumerona",
        correlationHint:
            "Mayojen luomispäivän 0.0.0.0.0 (13.0.0.0.0) juliaaninen päivänumero. Useimmat mayatutkijat käyttävät GMT-korrelaatiota 584283. Korrelaation vaihtaminen säilyttää mayapäivämäärän ja siirtää gregoriaanista päivämäärää.",
        customCorrelation: "Oma",
        jdnPrefix: "JDN",
        errors: {
            beforeCreation: "Päivämäärä on ennen mayojen luomispäivää 0.0.0.0.0 (13.0.0.0.0).",
            afterEnd: "Päivämäärä on viimeisen tuetun pitkän laskennan päivämäärän jälkeen.",
            invalidDate: "Päivämäärää ei ole olemassa.",
            invalidLongCount:
                "Virheellinen pitkän laskennan päivämäärä: luvut ovat 0–19, winal 0–17, enintään yhdeksän lukua.",
        },
    },
    inscription: {
        title: "Kaiverrus",
        longCount: "Pitkä laskenta",
        calendarRound: "Kalenterikierros",
        lordOfTheNight: "Yön herra",
        download: "Lataa kuvana (PNG)",
        copy: "Kopioi kuva leikepöydälle",
        copyUnsupported: "Tämä selain ei voi kopioida kuvia leikepöydälle.",
        copied: "Kaiverruksen kuva kopioitiin leikepöydälle.",
        copyFailed: "Kuvan kopioiminen leikepöydälle epäonnistui.",
        downloadFailed: "Kuvan luominen epäonnistui.",
        interpretation: "nykyaikainen taiteellinen tulkinta, ei historiallinen mayaglyfi",
        interpretationNote:
            "Kalabtunin, k'inchiltunin ja alautunin glyfit eivät ole oikeita mayaglyfejä: nykyajan tutkijat nimesivät nämä jaksot, eivätkä mayat koskaan kirjoittaneet niitä. Kuvat ovat taiteellisia tulkintoja.",
    },
    details: {
        title: "Tiedot",
        longCount: "Pitkä laskenta (kaikki jaksot)",
        tzolkin: "Tzolk'in",
        haab: "Haab'",
        lordOfTheNight: "Yön herra",
        gregorian: "Gregoriaaninen kalenteri",
        julian: "Juliaaninen kalenteri",
        jdn: "Juliaaninen päivänumero",
        dayNumber: "Päiviä 0.0.0.0.0:sta",
        correlation: "Korrelaatio",
    },
    date: {
        format: "{{day}}. {{month}} {{year}} {{era}}",
        formatWithWeekday: "{{weekday}} {{day}}. {{month}} {{year}} {{era}}",
        ce: "jaa.",
        bce: "eaa.",
    },
};

export { fi };
