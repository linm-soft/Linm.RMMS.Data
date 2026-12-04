# PO — Requirement — cuc-tuan-tuan-duong-detail (mobile · Chi tiết tuần đường)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong-detail` |
| title | [Mobile] [Cục · Tuần đường] -> Chi tiết tuần đường |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` (native) · web `PatrolRoadDetailPage` live RO · **cấm** typed CRUD |
| packKind | **`sheet`** (analy + STATUS · PO confirm) |
| stack | `native_dual` |
| thisAction | **Sheet RO patrol-session detail** `#sc-cuc-tuan-tuan-duong-detail` · zone `PH-10` only · entry list row `cuc-tuan-tuan-duong` · **cấm** gộp list / write / check-in / export |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_97ef67b4` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-tuan-tuan-duong-detail` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / e2e ở role PO |
| prior | data-analy **confirmed** · `_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md` · `-bff-endpoints.md` · `-action-tree.md` · `-real-data.md` · compact `handoff/data_analy-compact.md` · contentHash `sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149` · skillVersion `2026.11.18.1` · **hash skip** — **cấm** re-scan demo / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T01:00:00.000Z` |
| taskId | `task_97ef67b4` |

**Cấm:** gộp `#sc-cuc-tuan-tuan-duong` list/search (`GAP-MOB-ACT-01/02`) · invent POST/PUT/DELETE / check-in trên slug · invent path ngoài `GET patrol/sessions/{id}` · ERP.* · WebView HTML · `mfeStdUrl` · native alert · watermark process · ship `demoItems` · invent `—` filler (hide-null như web) · enqueue Edit/Save/Check-in (`GAP-MOB-ACT-07`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · auto-start twin (`GAP-MOB-ACT-06`) · Grid AC web / Report AC Lin*.

## 1. Goal

Màn **Chi tiết tuần đường** native dual (iOS SwiftUI + Android Compose): TopBar «Chi tiết tuần đường» · fields RO hide-null (Mã · Loại tuần · Tuyến · KM · Trạng thái · Ngày tuần · Bắt đầu · Người tuần · Khu · Điểm tuần · Phủ sóng · Ghi chú) · empty + Thử lại · auth gate. Persona: Cục / PH giám sát tuần đường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · `mfeStdUrl`.

**1 action = 1 feature.** Slug = sheet detail RO. GET / retry / fields / back = **cùng slug** — **không** enqueue. Parent list + login = reuse. Twin `hoat-dong-tuan-tuan-duong-detail` = share page · **pending_confirm** (không auto-start).

Entry: `cuc-tuan-tuan-duong` row → `patrolRoadDetailPath` / native push + `Id`.

## 2. changeScope `new_page`

Native **chưa** ship detail (real-data `sameMobile=gap`) → `new_page`. Web live RO — **không** Delta invent fields. SSOT visual = web `PatrolRoadDetailPage.tsx` + dual prototype Design tạo (demo STATUS **N/A**). **Cấm** invent filter/export/write/check-in không có trên web.

## 3. DoD (đo được)

1. Dual push `#sc-cuc-tuan-tuan-duong-detail` `data-testid=cuc-tuan-tuan-duong-detail` zone `PH-10`: title **Chi tiết tuần đường** · back → `cuc-tuan-tuan-duong` · fields bind §5–§6 · frame proto iOS 390×844 · Android 412×915.
2. Appear (token + id): GET `patrol/sessions/{id}` · bind DTO · **hide-null** (empty/null → không render field) · coverage `{round}%` · checkInCount text only · **cấm** nested check-in nav P1 · **cấm** map embed.
3. Missing/empty `:id` → empty «Không tìm thấy phiên tuần đường.» + Thử lại · **không** GET.
4. GET null/404 → empty `detailMiss` + retry. 4xx/5xx/catch → toast `loadError` + retry · **cấm** fake 200 / hardcode 1 phiên.
5. No token → auth gate login `PATROL_ROAD_LOGIN` với next về list tuần đường.
6. Kit reuse: `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` (retry) · EmptyChrome · Toast. **Cấm** raw OS alert.
7. Typography: label **13** · value **≥16** (`GAP-TYP-01`).
8. `tabs: none` · dual parity copy VN từ `PATROL_ROAD_LOOKUP_STATIC` · chrome OS OK.
9. Dev (sau): iOS `xcodegen`+`xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · BFF build PASS — **cấm** `yarn start:std`.
10. QA (sau): Maestro slug only · login → list → detail · empty/retry · store PNG — **cấm** e2e web.
11. BE align: **không** endpoint mới · Step 4b **N/A** · **cấm** invent controller · domain **Patrol**.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-tuan-tuan-duong-detail.md` | **exists** (analy) · sheet detail RO |
| DEM-01 | **N/A** (STATUS demo) | web SSOT `PatrolRoadDetailPage.tsx` · `PH-10` |
| DEM-02 | `specs/cuc-tuan-tuan-duong-detail/ui/prototype/` | Design dual stub next |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/cuc-tuan-tuan-duong-detail-bff-endpoints.md` | BFF GET by id |
| DA-03 | `specs/_data-analy/cuc-tuan-tuan-duong-detail-action-tree.md` | 1 detail + reuse parent/auth · twin pending_confirm |
| DA-04 | `specs/_data-analy/cuc-tuan-tuan-duong-detail-real-data.md` | §A+§B PASS · map none · progress display-only |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | Patrol · **cấm ERP.*** |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + CTX (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B. UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| title | Chi tiết tuần đường | Text | * | `LinmTopBar` title | LOOKUP `patrolRoad.detailTitle` |
| navBack | (chrome) | BackButton | * | `LinmTopBar` | pop → `cuc-tuan-tuan-duong` (`patrolRoadListBase`) |
| loading | Đang tải… | Progress / HintText | | chrome | LOOKUP `patrolRoad.loading` |
| emptyMiss | Không tìm thấy phiên tuần đường. | EmptyChrome | | empty | LOOKUP `patrolRoad.detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được danh sách tuần đường. | Toast | | toast | LOOKUP `patrolRoad.loadError` |
| code | Mã | Text (RO) | | `LinmDetailField` | DTO `code` · **hide-null** · label 13 / value ≥16 |
| patrolType | Loại tuần | Text (RO) | | `LinmDetailField` | `patrolType` · hide-null |
| route | Tuyến | Text (RO) | | `LinmDetailField` | `shownRouteName(routeName, route)` |
| km | KM | Text (RO) | | `LinmDetailField` | `chainageKmOnly(fromKm,toKm,route)` |
| status | Trạng thái | Text (RO) | | `LinmDetailField` | `status` raw · hide-null · **không** PATCH |
| plannedDate | Ngày tuần | DateText (RO) | | `LinmDetailField` | `plannedDate` ICT · hide-null |
| startedAt | Bắt đầu | DateText (RO) | | `LinmDetailField` | `startedAt` ICT · hide-null |
| user | Người tuần | Text (RO) | | `LinmDetailField` | `userDisplayName \|\| userName \|\| assigneeCode` |
| zone | Khu | Text (RO) | | `LinmDetailField` | `khuName \|\| zoneOrgName \|\| assigneeOrgName` |
| checkInCount | Điểm tuần | Text (RO) | | `LinmDetailField` | count only · **cấm** nested nav P1 |
| coveragePercent | Phủ sóng | Text (RO) | | `LinmDetailField` | `{round(coveragePercent)}%` · display only |
| note | Ghi chú | Text (RO) | | `LinmDetailField` | `note` · hide-null |

### Entry (parent / shell — không control riêng slug)

| Field | controlHint | Notes |
|-------|-------------|-------|
| list row | ListRow nav | parent `cuc-tuan-tuan-duong` · push + id · **không** reimplement list |
| auth gate | redirect | reuse `dang-nhap` · `PATROL_ROAD_LOGIN` · no token |
| twin | share page | `hoat-dong-tuan-tuan-duong-detail` · pending_confirm · **cấm** fork · **cấm** auto-start |

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| Appear / Retry | GET | `patrol/sessions/{id}` | **yes** · only |
| List search | — | — | **OUT** · owner `cuc-tuan-tuan-duong` |
| POST/PUT/DELETE / check-ins | — | — | **OUT** · cấm write trên slug |
| Export / filter | — | — | **OUT** · sheet pack |

### Bind map — khớp real-data §B

| uiField | GET | write |
|---------|-----|-------|
| code / patrolType / status / note | dto.* | — |
| route | routeName / route derived | — |
| km | fromKm / toKm derived | — |
| plannedDate / startedAt | dto · ICT | — |
| user | displayName / userName / assigneeCode | — |
| zone | khuName / zoneOrgName / assigneeOrgName | — |
| checkInCount / coveragePercent | dto · display only | — |
| empty / retry / loading | null/404/in-flight | — |

## 7. Open questions — PO chốt (autoApprove=ON)

| # | Topic | Decision |
|---|-------|----------|
| 1 | CTX | **Reuse** `docs/context/features/cuc-tuan-tuan-duong-detail.md` (analy written) |
| 2 | packKind | **sheet** confirm · Grid/Report AC **N/A** |
| 3 | Leave | **N/A** RO · không dirty form |
| 4 | GPS/offline/map | GPS/map **N/A** · offline = toast+empty+retry |
| 5 | Sibling enqueue | twin `hoat-dong-tuan-tuan-duong-detail` **pending_confirm** · **cấm** auto-start |
| 6 | Step 4b | **N/A** · giữ `GET patrol/sessions/{id}` |
| 7 | UNCLEAR analy | **none** · hash skip · **cấm** re-scan |
| 8 | hide-null vs `—` | **hide-null** (web Field) · **cấm** invent filler `—` |

## 8. Screens (REQUIRED)

| Surface | Demo / SSOT | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Chi tiết tuần đường | `#sc-cuc-tuan-tuan-duong-detail` · web `PH-10` · iOS+Android | **Sheet** detail RO | display GET | load · bind RO hide-null · empty/retry · back list · auth gate | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack: Modal form · Edit/Save · check-in CTA · filter · export · map · list body · nested check-in list.

**Action tree:** list → detail (owner) → GET/fields/retry/back cùng slug · parent/auth reuse · twin enqueue **pending_confirm** only · **cấm** enqueue chrome (`GAP-MOB-ACT-07`).

## 9. Device AC (REQUIRED)

| Case | AC |
|------|----|
| GPS | **N/A** (tech: no · count only) |
| Camera / biometric / push / map | **N/A** |
| Offline / network fail | toast `loadError` + empty + Thử lại · **cấm** hardcode phiên |
| Leave-dirty | **N/A** (read-only · không form dirty) |
| Native alert | **cấm** — toast / empty only |
| Typography | label **13** · field value **≥16** |
| Tab order | `tabs: none` |
| Dual parity | cùng copy VN · cùng zone / testid · chrome OS OK |
| Token | **yes** · no token → login next list |
| Progress fields | status / coverage / checkInCount **display-only** · **cấm** PATCH/POST trên slug |

## 10. Grid / Report AC

| Area | Acceptance |
|------|------------|
| Grid Kind B / DES-GRID-* | **N/A** — sheet pack · fields only |
| Toolbar export / Config / +Thêm | **N/A** · **cấm** invent |
| Filter Zone C | **N/A** · **cấm** invent |
| Report / dashboard AC | **N/A** |
| Form pair Create/Edit | **N/A** · RO only |
| Leave modal | **N/A** |

**grid_standard:** `sheet_detail_readonly` · **không** `shared_grid_example`.

## 11. KPI / DoD summary

| KPI | Pass |
|-----|------|
| Màn mở = GET thật theo `:id` | không `demoItems` |
| RO fields hide-null | khớp controlHint · **cấm** `—` filler |
| Empty / retry / auth | LOOKUP đúng |
| 1 action | chỉ detail owner |
| Twin | pending_confirm · không fork · không auto-start |
| Dual | iOS + Android cùng zone |

## 12. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| requirement | `specs/cuc-tuan-tuan-duong-detail/po/requirement.md` |
| compact | `specs/cuc-tuan-tuan-duong-detail/handoff/po-compact.md` |
| control-hint / real-data | `_data-analy/cuc-tuan-tuan-duong-detail-*` abs |
| Screens | `#sc-cuc-tuan-tuan-duong-detail` · Pattern Sheet detail · formPattern **N/A** |
| grid_standard | sheet_detail_readonly · Grid/Report **N/A** |
| Leave | N/A read-only |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web PatrolRoadDetailPage |
| Prototype | Design tạo dual iOS/Android + `reviewUrl` **cả hai** trước Approve |
| Open | none blocking · twin pending_confirm (board) |
| Next | `/agent-design-mobile` (khi tới lượt · **không** start ở turn PO) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T01:00:00.000Z` |
| priorContentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| sources | cuc-tuan-tuan-duong-detail-control-hint · real-data · action-tree · bff · PatrolRoadDetailPage · URL-MAP `/cuc/tuan/tuan-duong/:id` |
