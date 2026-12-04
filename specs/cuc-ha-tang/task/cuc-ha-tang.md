# Task pack — cuc-ha-tang (Team Lead)

| Field | Value |
|-------|-------|
| feature | `cuc-ha-tang` |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | `mobile` |
| formPattern | N/A (sheet chart+rows · no submit · toolbar/export none) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| contentHash | `sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d` |
| analyHash | `sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d` |
| taskId | `task_4ce8159a` |
| writtenAt | `2026-11-19T13:25:00.000+07:00` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| route_confirm | `task/route_confirm.md` · approve (new URL `/cuc/:khuKey/ha-tang/:topic`) |

## Decisions (locked)

- **changeScope=new_page** · native sheet RO · web InfraDetailPage live · **cấm** typed CRUD · **cấm** invent API
- Native dual · deep link `/cuc/{khuKey}/ha-tang/{topic}` (+ qs `id?`) · BFF/BE **reuse** `GET cuc/zones/{code}/infrastructure/{topic}` · Step 4b **N/A**
- ChartKit: LinmChartHost dual · `chart=donut`→Donut(+center Σ km) · `chart=bars`→BarList · **cấm** type 3
- Entry: `cuc-khu` InfraDashboard tile → `cucPaths.infra` · topics 11 keys · overview GET owner **cuc-khu** (không bind)
- **cấm ERP.*** · **cấm mfeStdUrl** · **cấm** `/gis/ha-tang` · **cấm** yarn build/e2e/start:std ở TL
- Siblings `cuc-khu` / `cuc-van-hanh` = **pending_confirm** · **cấm** auto start · **cấm** gộp
- Offline: optional soft last-200 cache key `code|topic|id` · GPS N/A · no write queue
- Dev: `/agent-dev-ios` + `/agent-dev-android` · QA queued riêng

## Screen / zones

| id | zone | notes |
|----|------|-------|
| DES-MOB-CUC-HA-TANG | `#sc-cuc-ha-tang` | data-testid=`cuc-infra-detail` |
| — | NAV · CHART · ROWS · EMPTY · ERROR · LOADING | tabs: none |
| states | donut · bars · loading · empty · error | ChartHost from field `chart` |

**Proto (path only):**  
- iOS: `specs/cuc-ha-tang/ui/prototype/ios/index.html#sc-cuc-ha-tang`  
- Android: `specs/cuc-ha-tang/ui/prototype/android/index.html#sc-cuc-ha-tang`

## Inventory → Dev

| id | label | controlHint | Dev notes |
|----|-------|-------------|-----------|
| title | detail.title / Hạ tầng | NavTitle | LinmTopBar · GET |
| navBack | back | BackButton | pop `cuc-khu` |
| chartHost | Biểu đồ | ChartHost | LinmChartHost donut\|bars |
| chartCenter | sum km | Text | blank → — |
| rowTitle / rowMeta / rowValue | rows[] | Text | LinmListRow · meta hide when blank |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | no token / 404 / null |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| busy | loading | Progress | aria-busy |

## Tasks

| id | role | deps | status | assign | notes |
|----|------|------|--------|--------|-------|
| T-IOS-SHT | dev-ios | TL done | **ready** | `/agent-dev-ios` | New sheet · auth · GET chart+rows · ChartHost dual · empty/error/retry · back → cuc-khu · parity proto iOS · **cấm** invent API / CRUD / chart type 3 |
| T-AND-SHT | dev-android | TL done | **ready** | `/agent-dev-android` | Mirror T-IOS-SHT · parity proto Android · same AC · **cấm** invent API / CRUD / chart type 3 |
| T-BE-API | — | — | **n/a** | — | reuse live GET · BFF MobileApiProxy 1:1 · Step 4b N/A |
| T-BE-MIG | — | — | **n/a** | — | entity/migration none |
| T-QA-E2E | qa | T-IOS + T-AND | pending | `/agent-qa*` | e2eQa ON · sim 6.9" + emulator · Maestro · **chỉ** QA role |

### T-IOS-SHT — acceptance map

- AC-SHT-01 auth required (guest → login / block per product)
- AC-SHT-02 title from GET `detail.title` (fallback Hạ tầng)
- AC-SHT-03 open sheet → GET `cuc/zones/{code}/infrastructure/{topic}` (+ `id?`)
- AC-SHT-04 ChartHost: `chart=donut` → Donut + center Σ km (blank → —)
- AC-SHT-05 ChartHost: `chart=bars` → BarList · **cấm** type 3
- AC-SHT-06 rows[] → LinmListRow (title/meta/value) · meta hide when blank
- AC-SHT-07 emptyMiss when no token / 404 / null detail
- AC-SHT-08 errLoad + btnRetry → re-GET
- AC-SHT-09 busy/loading state (aria-busy)
- AC-SHT-10 navBack → pop cuc-khu · topics 11 keys only
- AC-OUT-01 no invent API · typed CRUD · ERP · GIS · toolbar/export · overview bind · mfeStdUrl
- App base: `{BffBase}/mobile-bff/api/v1` · path không lặp prefix
- Implement notes: `implement/ios.md` (Dev writes)

### T-AND-SHT — acceptance map

- Same AC-SHT-01..10 · AC-OUT-01 as iOS
- data-testid / contentDescription align `cuc-infra-detail`
- Implement notes: `implement/android.md` (Dev writes)

## API / BFF

| item | value |
|------|-------|
| FormMode↔API | read-only GET by zone+topic(+id) |
| API | `GET cuc/zones/{code}/infrastructure/{topic}` · qs `id?` |
| BFF | MobileApiProxy → CucBoardController · 1:1 |
| App base | `{BffBase}/mobile-bff/api/v1` |
| Step 4b | **N/A** (endpoint live) |
| T-BE | skip |
| topics | tuyen · van-phong · cau · ham · nut-giao · tdn · tmc · don-vi · quoc-lo · cao-toc · mat-cat |

## route_confirm

| field | value |
|-------|-------|
| url | `/cuc/:khuKey/ha-tang/:topic` (+ qs `id?`) |
| nativeRoute | `cuc-ha-tang` |
| screen | DES-MOB-CUC-HA-TANG · `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` |
| api | `GET cuc/zones/{code}/infrastructure/{topic}` |
| mfeStdUrl | — (**cấm**) |
| decision | **approve** (new_page · URL-MAP) |
| entry | cuc-khu tile topic → `cucPaths.infra` |
| back | pop `cuc-khu` |
| detail | `task/route_confirm.md` |

## Repo gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` |
| `be_repo_confirm` | **confirm** — WebService · **không** align BE ở TL |
| `scaffold_new` | **N/A** — repos sẵn |
| kit | **reuse** LinmChartHost / LinmListRow / LinmTopBar / EmptyChrome / BackButton per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** · **cấm** BE align / migration / `/new-endpoint` ở TL |

## Dev assign (agent-dev-assign)

| lane | slash | repo | artifact out | blocked by |
|------|-------|------|--------------|------------|
| iOS | `/agent-dev-ios` | `Linm.RMMS.Mobile.iOS` | `implement/ios.md` | — (TL PASS) |
| Android | `/agent-dev-android` | `Linm.RMMS.Mobile.Android` | `implement/android.md` | — (TL PASS) |
| BE | — | — | — | N/A reuse GET |

**DoD Dev:** sheet mounts · GET chart+rows thật · AC-SHT pass · dual empty/error/retry · ChartHost donut\|bars · no invent endpoint · siblings not started.

## OUT of scope (HARD)

- invent API · typed CRUD · chart type 3 · ERP.* · `/gis/ha-tang` · mfeStdUrl · toolbar/export · overview GET bind
- Step 4b / migration / e2e / start:std ở TL
- auto-start siblings `cuc-khu` / `cuc-van-hanh`
- gộp iOS+Android 1 task id · WebView HTML prototype

## Prior artifacts (compact first)

- data_analy · po · design · sa compact under `handoff/`
- full: po/requirement · ui/design · ui/html-to-native-map · be/solution-discovery · `_data-analy/cuc-ha-tang-*`

## Next

1. STATUS team_lead → **confirmed** · phase → `dev` · T-IOS/T-AND ready
2. Queue next: `/agent-dev-ios` (then android) — **GAP-PKT-ROLE-01** không start trong task này
3. QA e2e chỉ sau Dev · `/agent-qa*`
