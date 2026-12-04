# PO — Requirement — cuc-mang-luoi-detail (mobile · Chi tiết tuyến)

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| title | [Mobile] [Cục · Mạng lưới] -> Chi tiết tuyến |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` (native) · web `NetDetailPage` live RO |
| packKind | **`sheet`** (analy + STATUS · PO confirm) |
| stack | `native_dual` |
| thisAction | **Chi tiết tuyến RO** `#sc-cuc-mang-luoi-detail` · zone `PH-10` only · entry list row `cuc-mang-luoi` · **cấm** gộp list / write / export |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_9e2ce60a` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-mang-luoi-detail` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / e2e ở role PO |
| prior | data-analy **confirmed** · `_data-analy/cuc-mang-luoi-detail-control-hint.md` · `-bff-endpoints.md` · `-action-tree.md` · `-real-data.md` · compact `handoff/data_analy-compact.md` · contentHash `sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9` · skillVersion `2026.11.15.2` · **hash skip** — **cấm** re-scan demo / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T17:25:00.000Z` |
| taskId | `task_9e2ce60a` |

**Cấm:** gộp `#sc-cuc-mang-luoi` list/search (`GAP-MOB-ACT-01/02`) · invent POST/PUT/DELETE `road-routes` trên slug · invent path ngoài `GET integration/road-routes/{id}` · ERP.* · WebView HTML · `mfeStdUrl` · native alert · watermark process · ship `demoItems` · AC implement lại kit đã map · enqueue Edit/Save (`GAP-MOB-ACT-07`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · Grid AC web / Report AC Lin*.

## 1. Goal

Màn **Chi tiết tuyến** native dual (iOS SwiftUI + Android Compose): TopBar «Chi tiết tuyến» · fields RO Mã / Tên / Loại tuyến / Cấp đường · conditional Tuyến cha · Ghi chú · empty + Thử lại · auth gate. Persona: Cục QLĐB · tra cứu mạng lưới. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · `mfeStdUrl`.

**1 action = 1 feature.** Slug = sheet detail RO. GET / retry / fields / back = **cùng slug** — **không** enqueue. Parent list + login = reuse.

Entry: `cuc-mang-luoi` row → `netDetail(id)` / native push + `Id`.

## 2. changeScope `new_page`

Native **chưa** ship detail (real-data `sameMobile=gap`) → `new_page`. Web live RO — **không** Delta Current vs New invent fields. SSOT visual = web `NetDetailPage.tsx` + dual prototype Design tạo (demo STATUS **N/A**). **Cấm** invent filter/export/write không có trên web.

## 3. DoD (đo được)

1. Dual push `#sc-cuc-mang-luoi-detail` `data-testid=cuc-mang-luoi-detail` zone `PH-10`: title **Chi tiết tuyến** · back → `cuc-mang-luoi` · fields bind §5–§6 · frame proto iOS 390×844 · Android 412×915.
2. Appear (token + id): GET `integration/road-routes/{id}` · bind DTO · empty string → `—` (code/name/kind/class) · **ẩn** parent nếu thiếu `parentName`/`parentCode` · **ẩn** notes nếu `notes` empty.
3. Missing/empty `:id` → empty «Không tìm thấy tuyến.» + Thử lại · **không** GET.
4. GET null/404 → empty `netDetailMiss` + retry. 4xx/5xx/catch → toast `netLoadError` (hoặc API message) + empty + retry · **cấm** fake 200 / hardcode 1 tuyến.
5. No token → auth gate login với next về list mạng lưới (parity web `netLogin`).
6. Kit reuse: `LinmTopBar` · `LinmDetailField` · `LinmSecondaryButton` (retry) · EmptyChrome · Toast. **Cấm** raw OS alert.
7. Typography: label **13** · value **≥16** (`GAP-TYP-01`).
8. `tabs: none` · dual parity copy VN từ LOOKUP · chrome OS OK.
9. Dev (sau): iOS `xcodegen`+`xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · BFF build PASS — **cấm** `yarn start:std`.
10. QA (sau): Maestro slug only · login → list → detail · empty/retry · store PNG — **cấm** e2e web.
11. BE align: **không** endpoint mới · Step 4b **N/A** · **cấm** invent controller.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-mang-luoi-detail.md` | **PO tạo** · sheet detail RO |
| DEM-01 | **N/A** (STATUS demo) | web SSOT `NetDetailPage.tsx` · `PH-10` |
| DEM-02 | `specs/cuc-mang-luoi-detail/ui/prototype/` | Design dual stub next |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-mang-luoi-detail-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/cuc-mang-luoi-detail-bff-endpoints.md` | BFF GET by id |
| DA-03 | `specs/_data-analy/cuc-mang-luoi-detail-action-tree.md` | 1 detail + reuse parent/auth |
| DA-04 | `specs/_data-analy/cuc-mang-luoi-detail-real-data.md` | §A+§B PASS · map/progress none |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | **cấm ERP.*** |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + CTX (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B. UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| title | Chi tiết tuyến | Text | * | `LinmTopBar` title | LOOKUP `netDetailTitle` |
| navBack | (chrome) | BackButton | * | `LinmTopBar` | pop → `cuc-mang-luoi` |
| loading | Đang tải… | Progress / HintText | | chrome | `netLoading` |
| emptyMiss | Không tìm thấy tuyến. | EmptyChrome | | empty | `netDetailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | `errorRetry` · re-GET |
| errorToast | Không tải được mạng lưới. | Toast | | toast | `netLoadError` |
| fieldCode | Mã | Text (RO) | * | `LinmDetailField` | `code` · empty → `—` · label 13 / value ≥16 |
| fieldName | Tên | Text (RO) | * | `LinmDetailField` | `name` |
| fieldKind | Loại tuyến | Text (RO) | * | `LinmDetailField` | `routeKind` |
| fieldClass | Cấp đường | Text (RO) | | `LinmDetailField` | `roadClass` · empty → `—` |
| fieldParent | Tuyến cha | Text (RO) | | `LinmDetailField` | show khi `parentName`\|\|`parentCode` · `{code} — {name}` |
| fieldNotes | Ghi chú | Text (RO) | | `LinmDetailField` | show khi `notes.trim()` |

### Entry (parent / shell — không control riêng slug)

| Field | controlHint | Notes |
|-------|-------------|-------|
| list row | ListRow nav | parent `cuc-mang-luoi` · push + id · **không** reimplement list |
| auth gate | redirect | reuse `dang-nhap` · no token |

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| Appear / Retry | GET | `integration/road-routes/{id}` | **yes** · only |
| List search | — | — | **OUT** · owner `cuc-mang-luoi` |
| POST/PUT/DELETE | — | — | **OUT** · cấm write |

### Bind map — khớp real-data §B

| uiField | GET | write |
|---------|-----|-------|
| code / name / routeKind / roadClass | dto.* | — |
| parent | parentCode / parentName | — |
| notes | notes | — |
| empty / retry / loading | null/404/in-flight | — |

## 7. Open questions — PO chốt (autoApprove=ON)

| # | Topic | Decision |
|---|-------|----------|
| 1 | CTX missing | **Tạo** `docs/context/features/cuc-mang-luoi-detail.md` từ analy + web |
| 2 | packKind | **sheet** confirm · Grid/Report AC **N/A** |
| 3 | Leave | **N/A** RO · không dirty form |
| 4 | GPS/offline map | GPS **N/A** · offline = toast+empty+retry |
| 5 | Sibling enqueue | **none** |
| 6 | Step 4b | **N/A** |
| 7 | UNCLEAR analy | **none** |

## 8. Screens (REQUIRED)

| Surface | Demo / SSOT | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Chi tiết tuyến | `#sc-cuc-mang-luoi-detail` · web `PH-10` · iOS+Android | **Sheet** detail RO | display GET | load · bind RO · empty/retry · back list · auth gate | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack: Modal form · Edit/Save · filter · export · map · list body.

**Action tree:** list → detail (owner) → GET/fields/retry/back cùng slug · parent/auth reuse · enqueue sibling **none**.

## 9. Device AC (REQUIRED)

| Case | AC |
|------|----|
| GPS | **N/A** (tech: no) |
| Camera / biometric / push / map | **N/A** |
| Offline / network fail | toast `netLoadError` + empty + Thử lại · **cấm** hardcode tuyến |
| Leave-dirty | **N/A** (read-only · không form dirty) |
| Native alert | **cấm** — toast / empty only |
| Typography | label **13** · field value **≥16** |
| Tab order | `tabs: none` |
| Dual parity | cùng copy VN · cùng zone / testid · chrome OS OK |
| Token | **yes** · no token → login next list |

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
| RO fields + conditional parent/notes | khớp controlHint |
| Empty / retry / auth | LOOKUP đúng |
| 1 action | chỉ detail owner |
| Dual | iOS + Android cùng zone |

## 12. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| requirement | `specs/cuc-mang-luoi-detail/po/requirement.md` |
| compact | `specs/cuc-mang-luoi-detail/handoff/po-compact.md` |
| control-hint / real-data | `_data-analy/cuc-mang-luoi-detail-*` abs |
| Screens | `#sc-cuc-mang-luoi-detail` · Pattern Sheet detail · formPattern **N/A** |
| grid_standard | sheet_detail_readonly · Grid/Report **N/A** |
| Leave | N/A read-only |
| peerStdUrl | — (native · **cấm** mfeStdUrl) · peer visual = web NetDetailPage |
| Prototype | Design tạo dual iOS/Android + `reviewUrl` **cả hai** trước Approve |
| Open | none blocking |
| Next | `/agent-design-mobile` (khi tới lượt · **không** start ở turn PO) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-18T17:25:00.000Z` |
| priorContentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
| sources | cuc-mang-luoi-detail-control-hint · real-data · action-tree · bff · NetDetailPage · URL-MAP `/cuc/mang-luoi/:id` |
