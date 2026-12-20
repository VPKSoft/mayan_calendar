# Mayan Calendar

Convert dates between the Maya calendar (Long Count, Tzolk'in and Haab') and the Gregorian calendar.

**Use it online:** https://vpksoft.github.io/mayan_calendar/ — open it in a browser, or install it as an app from the browser's address bar or menu (*Install app* / *Add to Home Screen*). It works offline after the first visit.

A React and TypeScript re-implementation of [VPKSoft/MayanCalendar](https://github.com/VPKSoft/MayanCalendar) (C#/.NET).

## Features
- Converts a proleptic Gregorian date to the Maya Long Count and back, as you type
- The Long Count as text (`13.0.0.0.0`) or one number per period, with the higher periods piktun, kalabtun,
  k'inchiltun and alautun
- The Calendar Round (Tzolk'in and Haab'), the Lord of the Night (G1–G9), the Julian calendar date and the Julian Day Number
- 27 correlations (GMT 584283 by default) or any custom Julian Day Number
- The date drawn as an inscription: bar-and-dot numerals with the period, day, month and Lord of the Night glyphs;
  download it as a PNG image or copy it to the clipboard
- English and Finnish, light and dark theme, installable and offline (PWA)

## The calendar library
The calculations are in the [`mayan-calendar`](https://www.npmjs.com/package/mayan-calendar) npm package
([VPKSoft/mayan-calendar-lib](https://github.com/VPKSoft/mayan-calendar-lib)), which depends only on
[astronomia](https://github.com/commenthol/astronomia) (MIT) for the Julian Day Number arithmetic. No MIT-compatible
Maya calendar package existed on npm (`@drewsonne/maya-dates` is GPL-3.0), so the Maya calculations are ported from the
.NET library.

```ts
import { MayanDate } from "mayan-calendar";

const date = MayanDate.fromLongCount("13.0.0.0.0");
date.gregorian; // { year: 2012, month: 12, day: 21 }
date.calendarRound; // "4 Ajaw 3 K'ank'in"
MayanDate.fromCalendarDate({ year: 2026, month: 12, day: 19 }).toString(); // "13.0.14.3.11"
```

Fix compared with the .NET library: the Lord of the Night is counted from the day number (G9 on 0.0.0.0.0).

Built with React, Vite, Ant Design, i18next, styled-components, Font Awesome and `vite-plugin-pwa`.

## Development
```bash
npm install
npm run dev
```

- `npm run build`: type-check and build into `dist`
- `npm test`: run the unit and component tests (Vitest); `npm run test:watch` to watch
- `npm run lint`: run Biome lint, format and check; `npm run lint-fix` to fix
- `npm run generate-pwa-assets`: regenerate the PWA icons from `public/app-icon.svg`

The application name, description, colors, copyright and URLs are in `app.config.json`.

Every push to `develop` is built and published to GitHub Pages by `.github/workflows/deploy-pages.yml` once GitHub Pages is on (*GitHub Actions* source in the [repository settings](https://github.com/VPKSoft/mayan_calendar/settings/pages)); until then the workflow is skipped.
A merge that changes the version in `package.json` creates a `vX.Y.Z` tag and a GitHub release (`.github/workflows/release.yml`).

## Credits
- Tzolk'in day signs (`src/Images/Glyphs/Days`): by CJLL Wright, from
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MAYA-g-log-cal-D01-Imix.png) (the `MAYA-g-log-cal-Dnn-*.png`
  files), [CC BY 2.5](https://creativecommons.org/licenses/by/2.5/).
- Haab' month signs (`src/Images/Glyphs/Months`): Sylvanus Griswold Morley, *An Introduction to the Study of the Maya
  Hieroglyphs* (1905), public domain, from [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1_pop.png).
- Long Count period glyphs k'in to piktun (`src/Images/Glyphs/Periods/*.png`): by Japf, public domain, from
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maya-Baktun.png).
- Kalabtun (also called hablatun), k'inchiltun and alautun (`src/Images/Glyphs/Periods/*.svg`): **not real Maya
  glyphs**. These periods are modern Mayanist inventions with no attested glyphs; the images are artistic
  interpretations generated with Microsoft Copilot for this project (MIT), and the app labels them as such.
- Lords of the Night G1–G9 (`src/Images/Glyphs/Lords`): by HERVE GALLET, adapted by Piquito veloz, from
  [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:G1_lord_of_the_night.png),
  [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). **These images are not MIT-licensed**; see
  [their license](src/Images/Glyphs/Lords/LICENSE.md).
- The bar-and-dot numerals and the app icon are drawn for this application (MIT).

## License
[MIT](LICENSE) © 2022-2026 Petteri Kautonen, except the Lords of the Night glyphs in `src/Images/Glyphs/Lords`, which
are [CC BY-SA 4.0](src/Images/Glyphs/Lords/LICENSE.md).
