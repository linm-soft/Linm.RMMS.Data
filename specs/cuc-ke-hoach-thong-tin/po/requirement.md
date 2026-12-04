# PO — Requirement — cuc-ke-hoach-thong-tin (mobile · list RO)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin` |
| title | [Mobile] Thông tin chung (Kế hoạch) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` (native) · web `PlanInfoListPage` live |
| packKind | **`list`** |
| formPattern | **N/A** (list read-only · không form write) |
| stack | `native_dual` |
| thisAction | **List RO work-orders** `#sc-cuc-ke-hoach-thong-tin` · search + pager · row → detail sibling · **cấm** gộp detail body / CRUD / `workType=` |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_7d6a50c4` · `/agent-qldb-workflow-mobile` · roleOnly=`po` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON queued → `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** e2e / `start:std` ở role PO |
| prior | data-analy **confirmed** · contentHash `sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd` · hash skip · **cấm** re-scan demo (**GAP-PO-DEMO-RESCAN-01**) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T01:55:00.000Z` |
| taskId | `task_7d6a50c4` |
| skillVersion | `2026.11.15.2` |

**Cấm:** gộp sibling detail/twin (`GAP-MOB-ACT-01/02`) · invent API ngoài `GET maintenance/work-orders` · ERP.* · `mfeStdUrl` · `yarn start:std` · ship `demoItems` SSOT · Kind B `LinErpListFilterBar` / export / FAB / row-menu CRUD · AC Lưu/submit trên slug · `workType=` query · watermark «Gói N» / «gen realapp» · native `UIAlert`/`AlertDialog` · AC tap-cycle tín hiệu / device label «iPhone» · start `pending_confirm` (`GAP-MOB-ACT-06`).

## 1. Goal

Màn **Thông tin chung** native dual: danh sách kế hoạch (work-orders) read-only từ BFF → BE Maintenance. Entry hub `cuc-ke-hoach` row «Thông tin chung». Guest → login `next=/cuc/ke-hoach/thong-tin`. Signed-in → GET list page=1. Search PH-02 + pager PH-05 · cards PH-03 · empty/error/retry PH-04. Row tap → sibling `cuc-ke-hoach-thong-tin-detail` (enqueue pending_confirm — **không** AC body detail trong pack này).

**1 action = 1 feature.** Slug owner = list RO only. Twin `hoat-dong-ke-hoach-thong-tin` = share page · pending_confirm.

## 2. changeScope `new_page`

Native **chưa** ship `#sc-cuc-ke-hoach-thong-tin`. SSOT visual/web = `PlanInfoListPage.tsx` `data-testid=cuc-ke-hoach-thong-tin` zones `PH-01..05` · LOOKUP `PLAN_INFO_LOOKUP_STATIC`. Design gen dual prototype iOS/Android parity copy. **Không** bảng Current vs New (`edit_page`).

## 3. DoD (đo được)

1. Dual native cùng `#sc-cuc-ke-hoach-thong-tin` · `data-testid=cuc-ke-hoach-thong-tin` · zones `PH-01..05` · copy VN từ LOOKUP.
2. Guest: **không** GET · navigate login với `next` product path.
3. Signed-in appear: GET `maintenance/work-orders?page=1&pageSize=20` qua Mobile.Bff · **cấm** `demoItems` fallback.
4. Search submit: trim · page=1 · GET `search` · **cấm** `workType=` trên owner.
5. Cards hiển thị: code · title||code · workType chip · status chip · routeName · dueAt (ICT) · progressPercent display `{n}%` (no PATCH).
6. Empty 0 rows: LOOKUP `planInfo.empty` + retry. Error/4xx/offline: LOOKUP `loadError` + retry · **cấm** native alert.
7. Pager: «Trang {page}/{total}» · prev/next · pageSize=20.
8. Row tap → push detail sibling slug · **cấm** GET `{id}` / detail body trên list pack.
9. Back → hub `cuc-ke-hoach`. Leave dirty **N/A**.
10. Typography: label/tab **13** · field **≥16**. Tabs: **none**.
11. Kit: `LinmTopBar` · phone search form · `LinmList`/cards · EmptyChrome · Pagination · Toast — **cấm** invent Kind B filter bar / export toolbar.
12. App chỉ `{BffBase}/mobile-bff/api/v1/…` · token Keychain/Encrypted · **cấm** ERP.*.
13. Dev (role sau): iOS + Android build PASS · BFF proxy path giữ `maintenance/work-orders`.
14. QA (role sau): Maestro slug này only · e2e-qa-mobile · **cấm** `yarn e2e-qa` web / `start:std`.
15. Grid Kind B full / Report AC Lin* = **N/A** — phone list SSOT (**không** DES-GRID CRUD).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-ke-hoach-thong-tin.md` | feature CTX |
| DEM-01 | **N/A** (STATUS demo N/A) · web SSOT `PlanInfoListPage.tsx` | hash skip · **cấm** crawl DemoRoot |
| DEM-02 | Design sẽ ghi `specs/cuc-ke-hoach-thong-tin/ui/prototype/ios|android/index.html` `#sc-cuc-ke-hoach-thong-tin` | dual |
| DI-01 | — | no Excel |
| DA-01 | `specs/_data-analy/cuc-ke-hoach-thong-tin-control-hint.md` | controlHint |
| DA-02 | `specs/_data-analy/cuc-ke-hoach-thong-tin-real-data.md` | real-data §A+§B PASS |
| DA-03 | `specs/_data-analy/cuc-ke-hoach-thong-tin-bff-endpoints.md` | BFF |
| DA-04 | `specs/_data-analy/cuc-ke-hoach-thong-tin-action-tree.md` | tree + share |
| HC-01 | `specs/cuc-ke-hoach-thong-tin/handoff/data_analy-compact.md` | prior compact |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `WorkOrdersController` · DOMAIN Maintenance | **cấm ERP.*** |

## 5. controlHint (PO chốt)

Nguồn DA-01 · real-data §B. UNCLEAR = **none**.

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Thông tin chung | Text | ≥16 | `LinmTopBar` | LOOKUP `planInfo.title` |
| navBack | (chrome) | BackButton | 16 | shell / TopBar | → `cuc-ke-hoach` |
| search `PH-02` | Tìm mã / tiêu đề / tuyến | SearchText + submit | label 13 / field ≥16 | phone search form | LOOKUP `searchPh`/`searchBtn` · **không** LinErpListFilterBar |
| list `PH-03` | danh sách | List | — | `LinmList` / LazyColumn | GET work-orders |
| row.code | Mã | Text | ≥16 | card primary | DTO `code` |
| row.title | Tiêu đề | Text | ≥16 | card title | `title` \|\| `code` |
| row.workType | Loại việc | Chip | 13 | chip | LOOKUP workType.* |
| row.status | Trạng thái | Chip | 13 | chip | LOOKUP status.* |
| row.routeName | Tuyến | Text | 13 | meta | |
| row.dueAt | Hạn | DateText | 13 | meta | ICT |
| row.progressPercent | Tiến độ | Text | 13 | meta | `{n}%` display-only |
| empty `PH-04` | Không có kế hoạch phù hợp. | EmptyChrome | ≥16 | empty | + retry |
| error `PH-04` | Không tải được danh sách kế hoạch. | Text | ≥16 | error | + retry |
| btnRetry | Thử lại | Button | 16 | secondary | re-GET |
| loading | Đang tải… | Progress | — | chrome | |
| pager `PH-05` | Trang {page}/{total} | Pagination | 13 | prev/next | pageSize=20 |

## 6. BFF / API (PO chốt path — **cấm** invent)

| Action | Method | Path | In slug? |
|--------|--------|------|----------|
| List | GET | `maintenance/work-orders` (`?search&page&pageSize=20`) | **yes** |
| Detail | GET | `maintenance/work-orders/{id}` | **no** — sibling detail |
| Create/Update/Delete | — | — | **no** — **cấm** trên list |
| workType filter | — | `workType=` | **cấm** owner |

## 7. Open questions — PO chốt

| ID | Question | Decision |
|----|----------|----------|
| packKind | list vs Kind B grid | **Confirm `list` phone search.** Grid Kind B / export / DES-GRID = **N/A**. |
| formPattern | — | **N/A** list RO. |
| Sibling detail + twin | enqueue | **pending_confirm** · **không** start (`GAP-MOB-ACT-06`). |
| progressPercent | PATCH? | **Display-only** · mutation → sibling / `cong-viec*`. |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A** — không signup trên slug. |
| Demo | STATUS N/A | Hash skip · cite web SSOT + control-hint · **cấm** re-scan. |

UNCLEAR = **none**.

## 8. Screens (REQUIRED)

| Surface | Demo / zone | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| List Thông tin chung | `#sc-cuc-ke-hoach-thong-tin` · PH-01..05 · `data-testid=cuc-ke-hoach-thong-tin` | **List RO** (phone search · cards · pager) | none | Auth gate · GET list · search · pager · empty/error/retry · row→detail nav · back hub | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack: detail body · twin implement · FAB · export · CRUD · workType filter · POST/PUT.

Frame: iOS 390×844 · Android 412×915 · safe area · dual copy parity.

### Action-tree (1 action = 1 feature)

```
cuc-ke-hoach
└── cuc-ke-hoach-thong-tin          ← owner (this pack)
    ├── auth / search / pager / empty/retry   ← same-slug chrome · không enqueue
    ├── cuc-ke-hoach-thong-tin-detail         ← pending_confirm
    └── hoat-dong-ke-hoach-thong-tin          ← twin share · pending_confirm
```

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Error chrome + retry · **cấm** hardcode list / demoItems |
| AC-D-02 | GPS deny | **N/A** |
| AC-D-03 | Leave dirty | **N/A** — không form write |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert` · Toast / in-screen error |
| AC-D-05 | Keyboard | Search field · submit không bị che safe area |
| AC-D-06 | Safe area | TopBar + list + pager không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Auth | Guest → login · signed-in GET · token required |
| AC-D-09 | Typography | label/chip 13 · field/title ≥16 |
| AC-D-10 | Dual parity | Cùng copy VN · cùng zones · cùng testid |

## 10. Grid / Report / Filter flags

| Flag | Value |
|------|-------|
| `grid_standard` (Kind B DES-GRID) | **N/A** — phone list · **không** apply `po-design-grid-standard` full |
| Report AC Lin* | **N/A** |
| Filter Zone C | Phone search form PH-02 only · **cấm** invent `LinErpListFilterBar` Kind B / date cluster / export |
| filter-bar-layout-hard | **N/A** web ERP bar — native giữ search parity web phone |

## 11. KPI / DoD summary

- Màn mở signed-in = data thật GET work-orders (real-data §A/B).
- Search + pager + empty/error hoạt động · không mock SSOT.
- Row → detail sibling (nav only) · twin/detail chưa Approve = không implement trong pack.

## 12. Handoff → Design

| Item | Value |
|------|-------|
| next role | `design` · `/agent-design-mobile` (khi tới lượt) |
| artifacts | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| control-map | khớp §5 + DA-01 · dual `#sc-cuc-ke-hoach-thong-tin` PH-01..05 |
| pattern | List RO · formPattern N/A |
| `grid_standard` | **false / N/A** (phone list) |
| real_view_parity | web `PlanInfoListPage` + LOOKUP |
| cấm | FAB · export · Kind B bar · detail body · invent controls |
| compact | `handoff/po-compact.md` |
| autoApprove | ON khi Design DoR |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:55:00.000Z |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
| sources | data_analy-compact · control-hint · real-data · action-tree · CTX |
