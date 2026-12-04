# Task pack — cuc-khu (Team Lead)

| Field | Value |
|-------|-------|
| feature | `cuc-khu` |
| packKind | `hub` |
| changeScope | `new_page` |
| lane | `mobile` |
| formPattern | N/A (hub 2-face · no submit · toolbar/export none) |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| contentHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |
| analyHash | `sha256:0841d17a130b52bfe3d15d7a7c9b9578b8f44d4c5ee335adc7dd32a8483e6102` |
| taskId | `task_95d2bebe` |
| writtenAt | `2026-11-19T18:25:00.000+07:00` |
| autoApprove | ON |
| e2eQa | ON (queued → `/agent-qa*` only) |
| route_confirm | `task/route_confirm.md` · approve (new URL `/cuc/:khuKey`) |

## Decisions (locked)

- **changeScope=new_page** · native hub RO · web CucKhuPage live · **cấm** typed CRUD · **cấm** invent API
- Native dual · deep link `/cuc/{khuKey}` · BFF/BE **reuse** `GET cuc/zones/{code}` + `GET cuc/zones/{code}/infrastructure` · Step 4b **N/A**
- Faces: **work** InfraDashboard · **area** `?mat=khu` · LinmSegment local · **không** API face-switch
- Entry: deep-link / parent board → `cucPaths.khu` · parent board wire = parent `cuc`/`cuc-dbvn` (không bind board GET trên owner)
- Sibling CTA: infra tiles → `cuc-ha-tang` · opsTile → `cuc-van-hanh` · **pending_confirm** · **cấm** auto start · **cấm** gộp
- **cấm ERP.*** · **cấm mfeStdUrl** · **cấm** bind dashboard/detail trên owner · **cấm** yarn build/e2e/start:std ở TL
- Offline: optional soft last-200 cache key `code` · GPS N/A · no write queue
- Dev: `/agent-dev-ios` + `/agent-dev-android` · QA queued riêng

## Screen / zones

| id | zone | notes |
|----|------|-------|
| DES-MOB-CUC-KHU | `#sc-cuc-khu` | data-testid=`cuc-khu` |
| — | NAV · SEG · WORK · AREA · EMPTY · ERROR · LOADING | tabs: content segment 2 face (not shell) |
| states | work · area · loading · empty · emptyInfra · error | dual face hub |

**Proto (path only):**  
- iOS: `specs/cuc-khu/ui/prototype/ios/index.html#sc-cuc-khu`  
- Android: `specs/cuc-khu/ui/prototype/android/index.html#sc-cuc-khu`

## Inventory → Dev

| id | label | controlHint | Dev notes |
|----|-------|-------------|-----------|
| title | zone name | NavTitle | LinmTopBar · GET zone · state · code |
| segWork / segArea | Dashboard · Khu QL | SegmentTab | LinmSegment · qs mat local |
| kpi* / donut / office / summary | infra overview | HubTile / Chart / Summary | GET infra → ha-tang |
| opsTile + 4 metric | Vận hành | HubTile wide | GET zone → van-hanh |
| route* | Đoạn tuyến | Section / Text | area face · routes[] |
| emptyInfra / routeEmpty / err / retry | chrome | Empty / Error / Button | no fake success |
| navBack | back | BackButton | pop parent |

## Tasks

| id | role | deps | status | assign | notes |
|----|------|------|--------|--------|-------|
| T-IOS-CKH | dev-ios | TL done | **ready** | `/agent-dev-ios` | New hub · auth · GET zone+infra · 2-face segment · sibling CTA · empty/error/retry · back parent · parity proto iOS · **cấm** invent API / CRUD / dashboard-detail bind |
| T-AND-CKH | dev-android | TL done | **ready** | `/agent-dev-android` | Mirror T-IOS-CKH · parity proto Android · same AC · **cấm** invent API / CRUD / dashboard-detail bind |
| T-BE-API | — | — | **n/a** | — | reuse live GET · BFF MobileApiProxy 1:1 · Step 4b N/A |
| T-BE-MIG | — | — | **n/a** | — | entity/migration none |
| T-QA-E2E | qa | T-IOS + T-AND | pending | `/agent-qa*` | e2eQa ON · sim 6.9" + emulator · Maestro · **chỉ** QA role |

### T-IOS-CKH — acceptance map

- CKH-AC-01 auth required (guest → login / block per product)
- CKH-AC-02 title from GET zone (name · state · code)
- CKH-AC-03 open hub → parallel GET `cuc/zones/{code}` + `cuc/zones/{code}/infrastructure`
- CKH-AC-04 work face: kpi* / donut / office / summary from infra overview
- CKH-AC-05 opsTile + 4 metric from GET zone counts
- CKH-AC-06 segWork / segArea local · qs `mat` · **không** API face-switch
- CKH-AC-07 area face: route* from `routes[]` · routeEmpty when empty
- CKH-AC-08 emptyInfra / empty / err + retry · **cấm** fake success
- CKH-AC-09 infra tiles → nav `cuc-ha-tang` · opsTile → `cuc-van-hanh` (siblings pending_confirm · query only)
- CKH-AC-10 navBack → pop parent board / deep-link parent
- AC-OUT-01 no invent API · typed CRUD · ERP · mfeStdUrl · GIS · toolbar/export · dashboard/detail/board bind · hardcode counts
- App base: `{BffBase}/mobile-bff/api/v1` · path không lặp prefix
- Implement notes: `implement/ios.md` (Dev writes)

### T-AND-CKH — acceptance map

- Same CKH-AC-01..10 · AC-OUT-01 as iOS
- data-testid / contentDescription align `cuc-khu`
- Implement notes: `implement/android.md` (Dev writes)

## API / BFF

| item | value |
|------|-------|
| FormMode↔API | read-only GET zone + infra overview |
| API | `GET cuc/zones/{code}` · `GET cuc/zones/{code}/infrastructure` |
| BFF | MobileApiProxy → CucBoardController · 1:1 |
| App base | `{BffBase}/mobile-bff/api/v1` |
| Step 4b | **N/A** (endpoint live) |
| T-BE | skip |
| Gates | TZ=tz_na · XCO=xco_na · SHARE=share_na |

## route_confirm

| field | value |
|-------|-------|
| url | `/cuc/:khuKey` |
| nativeRoute | `cuc-khu` |
| screen | DES-MOB-CUC-KHU · `#sc-cuc-khu` · `data-testid=cuc-khu` |
| api | `GET cuc/zones/{code}` + `GET cuc/zones/{code}/infrastructure` |
| mfeStdUrl | — (**cấm**) |
| decision | **approve** (new_page · URL-MAP) |
| entry | deep-link / board → `cucPaths.khu` |
| back | pop parent |
| detail | `task/route_confirm.md` |

## Repo gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.iOS` |
| `android_repo_confirm` | **confirm** — `Linm.RMMS.Mobile.Android` |
| `be_repo_confirm` | **confirm** — WebService · **không** align BE ở TL |
| `scaffold_new` | **N/A** — repos sẵn |
| kit | **reuse** LinmTopBar / LinmSegment / HubTile / Chart / Summary / EmptyChrome / BackButton per `ui/html-to-native-map.md` · `T-KIT` **n/a** |
| Step 4b / `T-BE-*` | **n/a** · **cấm** BE align / migration / `/new-endpoint` ở TL |

## Dev assign (agent-dev-assign)

| lane | slash | repo | artifact out | blocked by |
|------|-------|------|--------------|------------|
| iOS | `/agent-dev-ios` | `Linm.RMMS.Mobile.iOS` | `implement/ios.md` | — (TL PASS) |
| Android | `/agent-dev-android` | `Linm.RMMS.Mobile.Android` | `implement/android.md` | — (TL PASS) |
| BE | — | — | — | N/A reuse GET |

**DoD Dev:** hub mounts · GET zone+infra thật · 2-face segment · sibling CTA query · dual empty/error/retry · no invent endpoint · siblings not started · no dashboard/detail bind.

## OUT of scope (HARD)

- invent API · typed CRUD · ERP.* · mfeStdUrl · GIS · toolbar/export · dashboard/detail/board bind · hardcode counts
- Step 4b / migration / e2e / start:std ở TL
- auto-start siblings `cuc-ha-tang` / `cuc-van-hanh`
- gộp iOS+Android 1 task id · WebView HTML prototype

## Prior artifacts (compact first)

- data_analy · po · design · sa compact under `handoff/`
- full: po/requirement · ui/design · ui/html-to-native-map · be/solution-discovery · `_data-analy/cuc-khu-*`

## Next

1. STATUS team_lead → **confirmed** · phase → `dev` · T-IOS/T-AND ready
2. Queue next: `/agent-dev-ios` (then android) — **GAP-PKT-ROLE-01** không start trong task này
3. QA e2e chỉ sau Dev · `/agent-qa*`
