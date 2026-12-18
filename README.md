# Content Management Backend (ONE DSS)

Node/Express API behind the ONE DSS TV slideshow. It shows company, retail and wholesale performance (volume, value, run rate, growth) and needs no login.

It does not hold sales data. It calls the company's target APIs, applies the formulas and returns clean JSON to the frontend.

## Tech

- Node.js, Express 5, plain JavaScript (ES modules)
- No database. Names, regions and channels come from JSON files.

## Setup

1. Install packages: `npm install`
2. Create a `.env` file:

   | Variable | Meaning |
   |---|---|
   | `API_BASE_URL` | Base URL of the target APIs |
   | `API_KEY` | Sent as the `x-api-key` header |
   | `PORT` | Server port |
   | `CACHE_SECONDS` | Cache time for API answers (default 300) |

3. Start it: `nodemon src/app.js`

## Folder structure (`src/`)

| Folder | Job |
|---|---|
| `routes/` | URL paths only |
| `controllers/` | Read the request, call a service, send the response |
| `services/` | Business logic: join API data with masters, build the page data |
| `repositories/` | `api.repository.js` calls the real APIs. `masters.repository.js` reads the JSON masters. |
| `utils/` | `calc.js` (all formulas), `period.js`, `json.js`, `respond.js` |
| `middlewares/` | Error handling and 404 |
| `config/` | `env.js` |

Flow: route, controller, service, repository.

## Master data (the "APIs" we don't have)

- `employees.json`: TMs, regions, managers (with EPF numbers)
- `retail-showrooms.json`: every showroom with its channel, district and territory
- `wholesale-sites.json`: every wholesale site with its sub-channel and TM
- `masters.js`: fixed lists (channels, sub-channels, territories)

To add a missing site, call the `showroom-template` or `site-template` endpoint. It returns the full JSON file with new sites added as `"?"`. Fill in the `?` and replace the file.

## Real APIs used

All are GET with the `x-api-key` header, under `/api/prod/target/`.

| API | Used for |
|---|---|
| `main-channel-monthly-wise` (`main_channel` 501 retail, 500 wholesale) | Overall tiles, with last year's values |
| `tm-site` (`tm_code`, `year`, `month`, `period`) | Sites of one TM or manager |
| `sub-channel-tm` (`sub_channel`) | Wholesale totals per TM for each sub-channel (552 Vansale, 500 Distributor, 556 MBO, 558 Institutional) |

Every call is also made for `year - 1` to get last year's values.

## Local endpoints

Mounted at `/api/prod`. Every endpoint takes `?period=mtd|ytd&year=YYYY&month=M`.

- Company: `/company`, `/company/overview`
- Districts: `/districts`
- Retail: `/retail/territories`, `/retail/territories/:id`, `/retail/channels`, `/retail/summary`, `/retail/showroom-template`
- Wholesale: `/wholesale/regions`, `/wholesale/regions/:id`, `/wholesale/tms`, `/wholesale/tms/:id`, `/wholesale/sub-channels`, `/wholesale/summary`, `/wholesale/site-pages`, `/wholesale/site-template`

## Formulas (`utils/calc.js`)

All formulas live in this one file. Percentages have one decimal.

- **Achievement %** = achievement ÷ target × 100. Totals are sum of achievement ÷ sum of target, never an average of row %. A single site uses the API's own `achievement_percentage`.
- **Status colour**: green at 100% or more, yellow at 95% or more, red below that, grey when there is no target.
- **Growth (YoY)** = (this year − last year) ÷ last year × 100. It is 0 when there is no last year. Sites that sold only last year still count in last year's total.
- **Run rate** = achievement ÷ planned to date × 100.
  - Wholesale: daily target = month target ÷ weekdays in the month. Planned = daily target × weekdays gone.
  - Retail: 70% of the target is spread over weekdays and 30% over weekends, each divided by its own day count.
  - Monday to Friday are weekdays. Holidays are not removed. Today counts as gone.
  - YTD planned = full targets of past months (financial year starts in April) + this month's planned to date.

## Special rules

- **Territory 11 (T11)** is Special Sales. Its showrooms always go to the Special Sales channel, and it is not one of the 10 territories.
- **Excluded sites**: `EXCLUDED_SITE_CODES` in `retail.service.js` lists sites left out of every retail number (currently RA-INSTITUTIONAL SALES, `53803`).
- **MBO and Institutional pages** use `tm-site` with the manager's EPF.

## Caching

- API answers are cached in memory by full URL for `CACHE_SECONDS` (default 300).
- If the API fails, the last cached answer is reused. Failed calls are not cached.
- API timeout is 15 seconds.
- Calls with an empty cache: Retail summary 23 (MTD) or 34 (YTD), Wholesale summary 9 or 13, company overview 2.
