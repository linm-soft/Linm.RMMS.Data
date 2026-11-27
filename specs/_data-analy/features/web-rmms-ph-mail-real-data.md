# Data-analy — real-data bind — web-rmms-ph-mail

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-mail` |
| title | Gửi phản ánh, kiến nghị — Live citizen-incidents |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_c0b93534` |
| prefix API | `api/v1` · resources `integration` · `public` · cite `incident` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-mail` |
| mfeStdRoute | `/web-rmms-ph-mail` |
| productRoute | `/cuc/kien-nghi` |
| domain | Integration `citizen` · cite Incident · Auth · **cấm** invent PhMail* |
| contentHash | `sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-14T05:43:00.000Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Delta Current vs New (edit_page HARD)

| | Current | New |
|--|---------|-----|
| Hub path | `publicCucPaths.mail` = `/phan-anh` | `/cuc/kien-nghi` · alias `/web-rmms-ph-mail` |
| Label | LOOKUP `mail` | **giữ** · **không** `wait` trên CTA |
| List API | — | Live `GET integration/citizen-incidents` (+ `{id}` RO) |
| Auth | hotline public | list: `/dang-nhap?next=/cuc/kien-nghi` · keep `/cuc`+hotline open |
| Write | — | Cite Live POST · **P1 ship RO** · **cấm** silent ok |
| Peer | field-reflect `/phan-anh` | **cấm** reuse route · cite API only |
| BFF | Mobile.Bff | `mobileApiBase()` · **cấm** web-bff · **GAP** forward nếu thiếu |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/duong-day-nong` CTA `mail` → list `/cuc/kien-nghi` · Live GET list/detail RO | Nút placeholder khác · `/hoat-dong` invent · `/phan-anh` · patrol `/kien-nghi` mobile-d · ERP.* · Web BFF · native |
| LOOKUP_STATIC `mail` · bỏ `wait` trên hàng wire · auth `next=` | Mock list · hardcode VN · invent PhMailController |
| Cite public POST/GET track + signed POST | Ship create UI P1 nếu Design chưa zone |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-mail.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | mail bind |
| `mfe` | `HotlinePage` · `paths.ts` · `lookupStatic` | placeholder/`phan-anh` → wire | — |
| `api-list` | `GET integration/citizen-incidents` | empty state | toast retry · **cấm** alert |
| `api-detail` | `GET integration/citizen-incidents/{id}` | 404 empty | toast |
| `api-public` | `POST public/incidents` · `GET public/incidents/{trackingCode}` | track miss | toast · AllowAnonymous cite |
| `api-signed-create` | `POST integration/citizen-incidents` | — | 422 toast |
| `api-asset-types` | `GET integration/asset-types` | catalog empty | cite peer · optional P1 |
| `api-incident-peer` | `POST incident/incidents` · `GET incident/incidents` | peer field-reflect | **cấm** mount `/phan-anh` cho CTA này |
| `bff` | Mobile.Bff `:5202` | 503 | **GAP-PH-MAIL-BFF** |
| `domain-map` | Integration `citizen` · Incident peer | — | **GAP** slug row · **cấm ERP.*** |
| `peer` | `citizen.md` · field-reflect | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-cuc-public` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.mail | mail | Button/Nav | LOOKUP_STATIC | — | route `/cuc/kien-nghi` | yes | n/a |
| hub.wait | wait | — | LOOKUP_STATIC | — | **remove** on wired CTA | yes | n/a |
| list.search | search | Text/Search | copy | `…/citizen-incidents?search` | — | yes | n/a |
| list.trackingCode | TrackingCode | Text RO | — | list item | — | yes | n/a |
| list.type | IncidentType | Text RO | LOOKUP / init | list item | — | yes | n/a |
| list.status | Status | Text RO | LOOKUP | list item | — | yes | n/a |
| list.reportedAt | ReportedAt | Text RO | — | list item | — | yes | n/a |
| list.road | Road | Text RO | — | list item · code | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | DTO RO | Text RO | — | `GET …/citizen-incidents/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/kien-nghi` | yes | n/a |
| create.* | (Design) | Form | — | — | `POST public/incidents` **hoặc** `POST …/citizen-incidents` | cite | **P1 out nếu chưa zone** |
| track.code | tracking | Text/Search | — | `GET public/incidents/{trackingCode}` | — | cite | optional |

**Create body (cite Live PublicIncidents / CitizenIncident):** `ReporterName` · `Phone` · `Description` · `IncidentType` · optional `Email` · `Address` · `Lat` · `Lng` · `Road` · `Chainage` · `MediaMeta` · `ReportedAt` · Status default `received` · Source `citizen`.

**List query (cite Live):** `search` · `status` · `road` · `page` · `pageSize`.

**Cấm** invent PhMail domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock list khi BFF GET đã có · **cấm** wire CTA → `/phan-anh` · **cấm** ship POST UI trước Design zone (cite OK).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-cuc-public')` | CTX + tờ | hardcode VN mới |
| citizen-incidents | `GET mobile-bff/api/v1/integration/citizen-incidents` | Integration CitizenIncident | Dropdown cứng demo |
| citizen detail | `GET …/citizen-incidents/{id}` | Integration | invent detail path |
| public track | `GET …/public/incidents/{trackingCode}` | PublicIncidentsController | invent track path |
| asset-types | `GET integration/asset-types` | Integration | invent asset-type in PhMail |
| road-routes | `GET integration/road-routes/search` | peer net / citizen | ROAD_ROUTE_SEED |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | **không** trên slug này P1 · Lat/Lng RO trên detail nếu có |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Live citizen-incidents list/detail | PASS cite API |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD ship P1 | **Out** — cite only |
| Mobile.Bff forward | **GAP-PH-MAIL-BFF** |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút · không `/phan-anh` |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Integration citizen · BFF forward |
| Dev | wire + Live GET · no invent controller |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T05:43:00.000Z` · `changeScope=edit_page`
