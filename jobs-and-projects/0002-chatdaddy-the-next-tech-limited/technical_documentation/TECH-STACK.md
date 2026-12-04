# Tech Stack

Technologies used across the ChatDaddy platform (2022–2024). Levels of use are based on the volume and depth of my changes, not on a self-rating.

## Languages

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| TypeScript | All services and the modern React frontends; typed handlers, entities, API contracts and React props/state. | **Heavy** — the primary language across all 1,866 substantive commits. | CRM tickets, campaigns, round-robin, custom fields. |
| JavaScript / JSX | Legacy React components, small utility scripts and a few `.jsx` notification components. | Light–regular | `src/Notifications/ConditionRow.jsx`, legacy admin components. |
| SQL | TypeORM entity/query definitions, indexes and migrations across four services. | Regular | `OrderData` indexes, campaign `accountIds` migration. |
| YAML | OpenAPI contracts, Serverless configs and GitHub Actions workflows. | Regular | `openapi.yaml` in IM/payments, NLP workflows. |
| JSON | White-label brand configs, notification templates, locale catalogs, service config. | Regular | `src/Whitelabelling/apps/*.json`, auth `templates.json`. |

## Frameworks and runtimes

| Framework / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| React | Built and refactored pages, tables, forms, drag-and-drop boards and modals. | **Heavy** — 1,051 substantive commits in the dashboard plus the admin panel. | Orders page, CRM board, Inbox panels, notification builder. |
| Material UI (MUI) | Built UI with the shared `Grid`/theme system, MUI inputs, dialogs, data grids and date pickers. | **Heavy** | Component refactors, CRM cards, filter popovers. |
| React Admin | Extended the internal admin resources, data provider and custom CSV upload screens. | Regular | Bulk subscriptions, teams, products, subscriptions. |
| Chrome Extensions (Manifest V3) | Built the popup app, content script and `chrome.*` integrations (tabs, scripting, cookies, storage). | **Heavy within `chrome-extension`** (~58% of that repo) | Shop credential bridge, extension detection marker. |
| `react-query` | Data fetching/caching for login, teams, trackings and services. | Regular | Extension hooks (`useChatDaddyLogin`, `useTrackings`). |
| `@chatdaddy/client` | Generated API client for auth, teams, trackings and services. | Regular | Extension login/tracking flows. |
| Node.js + Express + `openapi-backend` | Implemented route handlers behind an OpenAPI-first backend. | **Heavy** | Campaigns, shop/order APIs, CRM APIs, payments. |
| TypeORM | Entities, relations, migrations, indexes and query builders. | **Heavy** | `OrderData`, campaign scheduling, account assignees. |
| Serverless Framework (AWS Lambda) | Worked within the serverless deployment model and handler lifecycle. | Regular | Service route handlers and `serverless.yml` changes. |
| Formik + Yup | Built validated forms for boards and custom fields. | Regular | CRM board add/edit, custom-field editor. |
| DnD Kit / react-dnd / React Flow | Drag-and-drop ticket stages, sortable custom fields and flow-canvas work. | Regular | CRM board DnD, field ordering, flow builder. |
| Jest + Supertest + ts-jest | Wrote and maintained unit/integration tests for services. | Regular | Campaign scheduling, purchases, Pocket Pay, CRM tickets. |

## Databases

| Database | How I used it | Level of use | Example feature |
|---|---|---|---|
| PostgreSQL | Primary relational store for auth, shop, IM, payments and NLP services; indexes and migrations. | **Heavy** | Order data, payment records, CRM-adjacent tables. |
| MongoDB | Document queries and operators for IM chats, contacts and CRM boards/tickets. | Regular | `src/repository/mongodb/operators/crm-*.ts`. |
| MySQL | Campaign service persistence and migrations. | Regular | Campaign `accountIds`, broadcast-hour columns. |

## Cloud / DevOps

| Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| AWS Lambda | Runtime for the serverless services I worked in. | Regular–heavy | All backend handlers. |
| AWS S3 / SNS | File/attachment storage and event notifications. | Light–regular | Attachment fields, notifications. |
| Serverless Framework | Deployment configuration and local offline testing. | Regular | `serverless.yml`, handler setup. |
| GitHub Actions | Fixed and maintained lint/test/deploy workflows. | Regular | NLP CI repair (13 commits). |
| SendGrid | Partner-specific email notifications. | Light | Auth notification sender config. |
| Stripe | Subscription/payment flows in admin and payments service. | Regular | Admin subscriptions, payment records. |
| Pocket Pay | New payment provider integration. | Regular | Payment links and webhooks. |
| OpenAPI / Stoplight | Contract-first API design; generated TypeScript types. | Regular | 23 IM commits touched `openapi.yaml`. |
| Firebase / web-push | Notification delivery channels in auth. | Light | Notification pipeline context. |
| Chrome Web Store API (`chrome-webstore-upload`) | Automated zip/upload/publish of the extension. | Regular | `scripts/push-to-webstore.js`, `.github/workflows/deploy.yml`. |

## Testing

| Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| Jest | Service unit/integration tests. | Regular | Campaign scheduling, CRM, Pocket Pay. |
| Supertest | HTTP-level route tests. | Regular | Shop/order and IM route tests. |
| `chance` | Fixture/data generation in tests. | Light | Test setup utilities. |
| `ChromeInterface` mocks | Replaced `chrome.*` APIs when running the popup in a normal browser. | Light | `src/chrome-interface/mock.ts`. |

## Libraries

| Library | How I used it | Level of use | Example feature |
|---|---|---|---|
| `libphonenumber-js` | Phone parsing, country-code normalization and validation. | Regular | Default country code in the shop service. |
| `pino` | Structured logging in service handlers. | Regular | Payment/order/CRM logging. |
| `mustache` | Variable substitution in message text and attachments. | Light–regular | Templated attachments. |
| `date-fns` / `moment` | Date formatting, timezones and scheduling. | Regular | Broadcast windows, ticket timers. |
| `csv-string`, `react-csv`, `csvtojson` | CSV import/export. | Regular | Admin bulk subscriptions, order CSV export. |
| `jsonwebtoken` | Token handling in service/auth code. | Light | Auth/token paths. |
| `dagre` / React Flow | Flow layout and graph rendering. | Light–regular | Message-flow builder. |
| `react-joyride` / Product Fruits | Onboarding tours and product hints. | Light | Onboarding/white-label. |
