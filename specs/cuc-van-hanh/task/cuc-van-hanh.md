# Task pack — cuc-van-hanh (Team Lead)

| Field | Value |
|-------|-------|
| feature | `cuc-van-hanh` |
| packKind | `hub` |
| changeScope | `new_page` |
| lane | `mobile` |
| formPattern | N/A (hub KPI + date filter · no submit · toolbar/export none) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| contentHash | `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| analyHash | `sha256:a87f41892f2da561dca6107986f66c09043e01dd290a3c808acf78740ba8f9ea` |
| taskId | `task_d95d6cdb` |
| writtenAt | `2026-11-19T16:30:00.000+07:00` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| route_confirm | `task/route_confirm.md` · approve (new URL `/cuc/:khuKey/van-hanh`) |

## Decisions (locked)

- **changeScope=new_page** · native hub RO · web CucOpsPage live · **cấm** typed CRUD · **cấm** invent API
- Native dual · deep link `/cuc/{khuKey}/van-hanh` · BFF/BE **reuse** `GET cuc/zones/{code}/dashboard?from&to` · Step 4b **N/A**
- Entry: `cuc-khu` OpsCriterion → `cucPaths.ops(zone)` · title from GET `detail.name` (fallback Vận hành)
- Cards nav: patrol→`giam-sat` · inspect→`cuc-phien` · incident→`van-de` · work×4→`cong-viec` (status qs)
- Filter: FilterRow + BottomSheet from/to · Today · Apply → re-GET
- **cấm ERP.*** · **cấm mfeStdUrl** · **cấm** yarn build/e2e/start:std ở TL
- Siblings `giam-sat` / `cuc-phien` / `van-de` / `cong-viec` = **pending_confirm** · **cấm** auto start · **cấm** gộp · **cấm** sibling list bind
- Offline: optional soft last-200 cache key `code|from|to` · GPS N/A · no write queue
- Dev: `/agent-dev-ios` + `/agent-dev-android` · QA queued riêng

## Screen / zones

| id | zone | notes |
|----|------|-------|
| DES-MOB-CUC-VAN-HANH | `#sc-cuc-van-hanh` | data-testid=`cuc-ops` |
| — | NAV · FILTER · SHEET · LEAD · WORK · EMPTY · ERROR · LOADING | tabs: none |
| states | default · loading · empty · error · filter sheet | Hub KPI |

**Proto (path only):**  
- iOS: `specs/cuc-van-hanh/ui/prototype/ios/index.html#sc-cuc-van-hanh`  
- Android: `specs/cuc-van-hanh/ui/prototype/android/index.html#sc-cuc-van-hanh`

## Inventory → Dev

| id | label | controlHint | Dev notes |
|----|-------|-------------|-----------|
| title | detail.name / Vận hành | NavTitle | LinmTopBar · GET name |
| navBack | back | BackButton | pop `cuc-khu` |
| filterBtn / sheet | Lọc thời gian | FilterRow / BottomSheet | from/to · Today · Apply → re-GET |
| cardPatrol | Tuần đường | HubTile | count + nav → `giam-sat` |
| cardInspect | Tuần kiểm | HubTile | count + nav → `cuc-phien` |
| cardIncident | Sự cố | HubTile | count + nav → `van-de` |
| secWork | Công việc | SectionLabel | section header |
| work×4 | Công việc (4 status) | HubTile | counts + nav → `cong-viec` + status qs |
| emptyMiss | (empty hub) | EmptyChrome | no token / null detail per design |
| errLoad / btnRetry | Không tải… / Thử lại | Text / Button | catch + re-GET |
| skel | loading | Skeleton | 4 cards · aria-busy |

## Tasks

| id | role | deps | status | assign | notes |
|----|------|------|--------|--------|-------|
| T-IOS-CVH | dev-ios | TL done | **ready** | `/agent-dev-ios` | New hub · auth · GET 7 counts · filter sheet · card nav · empty/error/retry · back → cuc-khu · parity proto iOS · **cấm** invent API / CRUD / sibling list bind |
| T-AND-CVH | dev-android | TL done | **ready** | `/agent-dev-android` | Mirror T-IOS-CVH · parity proto Android · same AC · **cấm** invent API / CRUD / sibling list bind |
| T-BE-API | — | — | **n/a** | — | reuse live GET · BFF MobileApiProxy 1:1 · Step 4b N/A |
| T-BE-MIG | — | — | **n/a** | — | entity/migration none |
| T-QA-E2E | qa | T-IOS + T-AND | pending | `/agent-qa*` | e2eQa ON · sim 6.9" + emulator · Maestro · **chỉ** QA role |

### T-IOS-CVH — acceptance map

- AC-CVH-01 auth required (guest → login / block per product)
- AC-CVH-02 title from GET `detail.name` (fallback Vận hành)
- AC-CVH-03 open hub → GET `cuc/zones/{code}/dashboard?from&to`
- AC-CVH-04 LEAD cards: patrol / inspect / incident show counts from DTO
- AC-CVH-05 WORK section + 4 status HubTiles show counts
- AC-CVH-06 filter sheet from/to · Today · Apply → re-GET same endpoint
- AC-CVH-07 cardPatrol → nav `giam-sat` · cardInspect → `cuc-phien` · cardIncident → `van-de`
- AC-CVH-08 work×4 → nav `cong-viec` + status query
- AC-CVH-09 emptyMiss when no token / null detail (per design)
- AC-CVH-10 errLoad + btnRetry → re-GET
- AC-CVH-11 Skeleton loading (4 cards · aria-busy)
- AC-CVH-12 navBack → pop `cuc-khu`
- AC-OUT-01 no invent API · typed CRUD · ERP · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · hardcode counts
- App base: `{BffBase}/mobile-bff/api/v1` · path không lặp prefix
- Implement notes: `implement/ios.md` (Dev writes)

### T-AND-CVH — acceptance map

- Same AC-CVH-01..12 · AC-OUT-01 as iOS
- data-testid / contentDescription align `cuc-ops`
- Implement notes: `implement/android.md` (Dev writes)

## API / BFF

| item | value |
|------|-------|
| FormMode↔API | read-only GET by zone+from+to |
| API | `GET cuc/zones/{code}/dashboard` · qs `from` · `to` |
| BFF | MobileApiProxy → CucBoardController · 1:1 |
| DTO | `CucZoneDashboardDto` · 7 counts + name/groupKey/from/to |
| App base | `{BffBase}/mobile-bff/api/v1` |
| Step 4b | **N/A** (endpoint live) |
| T-BE | skip |

## route_confirm

| field | value |
|-------|-------|
| url | `/cuc/:khuKey/van-hanh` |
| nativeRoute | `cuc-van-hanh` |
| screen | DES-MOB-CUC-VAN-HANH · `#sc-cuc-van-hanh` · `data-testid=cuc-ops` |
| api | `GET cuc/zones/{code}/dashboard?from&to` |
| mfeStdUrl | — (**cấm**) |
| decision | **approve** (new_page · URL-MAP) |
| entry | cuc-khu OpsCriterion → `cucPaths.ops(zone)` |
| back | pop `cuc-khu` |
| detail | `task/route_confirm.md` |

## Repo gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` |
| `be_repo_confirm` | **confirm** — WebService · **không** align BE ở TL |
| `scaffold_new` | **N/A** — repos sẵn |
| kit | **reuse** LinmTopBar / BackButton / HubTile / FilterRow / BottomSheet / Skeleton / EmptyChrome per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** · **cấm** BE align / migration / `/new-endpoint` ở TL |

## Dev assign (agent-dev-assign)

| lane | slash | repo | artifact out | blocked by |
|------|-------|------|--------------|------------|
| iOS | `/agent-dev-ios` | `Linm.RMMS.Mobile.iOS` | `implement/ios.md` | — (TL PASS) |
| Android | `/agent-dev-android` | `Linm.RMMS.Mobile.Android` | `implement/android.md` | — (TL PASS) |
| BE | — | — | — | N/A reuse GET |

**DoD Dev:** hub mounts · GET 7 counts thật · filter kỳ · card nav sibling query · dual empty/error/retry · no invent endpoint · siblings not started · no sibling list bind.

## OUT of scope (HARD)

- invent API · typed CRUD · ERP.* · mfeStdUrl · MapLibre · toolbar/export · sibling list bind · hardcode counts
- Step 4b / migration / e2e / start:std ở TL
- auto-start siblings `giam-sat` / `cuc-phien` / `van-de` / `cong-viec`
- gộp iOS+Android 1 task id · WebView HTML prototype

## Prior artifacts (compact first)

- data_analy · po · design · sa compact under `handoff/`
- full: po/requirement · ui/design · ui/html-to-native-map · be/solution-discovery · `_data-analy/cuc-van-hanh-*`

## Next

1. STATUS team_lead → **confirmed** · phase → `dev` · T-IOS/T-AND ready
2. Queue next: `/agent-dev-ios` (then android) — **GAP-PKT-ROLE-01** không start trong task này
3. QA e2e chỉ sau Dev · `/agent-qa*`
