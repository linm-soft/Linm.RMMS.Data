# PO — Requirement — cuc-tai-san-tra-cuu-detail (mobile sheet)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| title | [Mobile] Chi tiết tài sản (tra cứu) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO confirm · data-analy đề xuất) |
| formPattern | **N/A** (detail RO hide-null · **cấm** typed CRUD) |
| stack | `native_dual` |
| thisAction | **Sheet RO road-assets/{id}** `#sc-cuc-tai-san-tra-cuu-detail` · PH-10 only · hide-null fields · pinMap → gis · **cấm** gộp list / twin / typed CRUD |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_abf2ac55` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · **cấm** e2e / `yarn start:std` / `mfeStdUrl` ở PO |
| prior | data-analy **confirmed** · task `task_9bc547e6` · compact `handoff/data_analy-compact.md` · control-hint `contentHash` `sha256:9bbb10c0+529c0371+road-assets-id-detail` · real-data `sha256:9bbb10c0+529c0371+real-detail-id` · **hash skip** — **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T05:40:00.000Z` |
| taskId | `task_abf2ac55` |

**Cấm:** gộp list body / twin hub (`GAP-MOB-ACT-01`) · invent path ≠ `asset/road-assets/{id}` · typed CRUD / Edit/Save (`GAP-MOB-ACT-07`) · invent export/toolbar · embed map engine trên slug · ship `demoItems` SSOT · ERP.* · `mfeStdUrl` · WebView HTML · system alert · watermark · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`).

## 1. Goal

Màn **Chi tiết tài sản** native dual (iOS SwiftUI + Android Compose): auth gate · GET by id · DetailField RO hide-null · empty/error + retry · pinMap CTA → `/gis?focus={id}` khi có coords. Persona: Cục QLĐB · xem chi tiết từ list tra cứu. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · clone controller · WebView bọc HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `cuc-tai-san-tra-cuu-detail` = sheet `#sc-cuc-tai-san-tra-cuu-detail` zone `PH-10`. Appear GET / fields / retry / back / auth = **cùng slug** (`GAP-MOB-ACT-07`). pinMap → reuse `ban-do`/gis = sibling **pending_confirm** (`GAP-MOB-ACT-06`) — **không** invent map slug mới · **không** embed map P1.

Entry: list `cuc-tai-san-tra-cuu` row → push detail `/cuc/tai-san/tra-cuu/:id`. Back → pop list base. Twin `/hoat-dong/tai-san/tra-cuu/:id` = sibling `hoat-dong-tai-san-tra-cuu-detail` **pending_confirm** · **cấm** start trong pack này.

## 2. changeScope `new_page`

Native **chưa** ship màn `#sc-cuc-tai-san-tra-cuu-detail`. Không bảng Current vs New (`edit_page`). SSOT visual = web `AssetSearchDetailPage.tsx` `data-testid=cuc-tai-san-tra-cuu-detail` + Design dual proto (role sau) iOS 390×844 · Android 412×915 · **parity copy** LOOKUP `ASSET_SEARCH_LOOKUP_STATIC`. Field + API khớp CTX + data-analy — **cấm** invent Edit/Save / export / list search trên detail.

| ID | Current | New (BY-URL + AssetSearchDetailPage) | Surface |
|----|---------|---------------------------------------|---------|
| GAP-MOB-CTS-DET-01 | slug specs draft | Native route `/cuc/tai-san/tra-cuu/:id` · same sheet RO | screen |
| GAP-MOB-CTS-DET-DATA-01 | — | GET `asset/road-assets/{id}` · hide-null fields | BFF |
| GAP-MOB-CTS-DET-MAP-01 | — | CTA pin → `/gis?focus={id}` khi coords · **không** embed | CTA |
| GAP-MOB-CTS-DET-CRUD-01 | — | **cấm** typed CRUD new_page (sheet RO only) | pack |
| GAP-MOB-CTS-DET-TB-01 | — | **không** toolbar export / edit trên web | toolbar |

**OUT:** invent path · ERP.* · `mfeStdUrl` · `demoItems` · list search · POST/PUT/DELETE · twin implement · embed map.

## 3. DoD (đo được)

1. Dual native: iOS SwiftUI + Android Compose — **cùng** zone `#sc-cuc-tai-san-tra-cuu-detail` `PH-10`: TopBar title «Chi tiết tài sản» · back · DetailField RO · pinMap · empty/error/retry · loading. Frame proto iOS 390×844 · Android 412×915 · **parity copy VN**.
2. Guest → Navigate login `next=/cuc/tai-san/tra-cuu` · **không** GET detail.
3. Appear signed-in + valid `:id` → GET `asset/road-assets/{id}` · bind fields từ DTO — **cấm** `demoItems` SSOT.
4. Missing / invalid id → failed + LOOKUP `detailMiss` + retry · **không** GET (hoặc fail path rõ).
5. Fields hide-null (khớp real-data §B): `code` · `name` (hide nếu = code / empty) · `type` (`assetTypeLabel`) · `route` (`shownRouteName`) · `km` (`chainageKmOnly`) · `status` (active/inactive/unknown) · `gps` (`formatPinnedLatLong` chỉ khi lat+lng) · `updatedAt` (`formatIctDisplay`).
6. pinMap «Xem trên bản đồ»: enabled khi có coords → navigate `/gis?focus={id}` · disabled !coords · **không** embed map engine trên slug · sibling gis **pending_confirm** (`GAP-MOB-ACT-06`).
7. null/404: LOOKUP `detailMiss` + retry · Network/4xx/5xx: toast + empty + retry · **cấm** fake 200 / fallback demo DTO.
8. Back → pop list `cuc-tai-san-tra-cuu` · Leave dirty **N/A** (không form write).
9. Kit reuse: `LinmTopBar` · `LinmDetailField` · PrimaryButton pinMap · EmptyChrome · Button retry · Progress · Toast. **Cấm** raw alert / invent FAB / Edit.
10. App chỉ `{BffPrefix}` · token Keychain / Encrypted · **cấm** biết RMMS `:5101`.
11. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
12. QA (role sau): Maestro slug `cuc-tai-san-tra-cuu-detail` only · live sim 6.9" + emulator · store PNG `qa/store/cuc-tai-san-tra-cuu-detail` · **cấm** `yarn e2e-qa` web.
13. BE align: **không** endpoint mới — reuse `RoadAssetsMobileController.GetById` proxy `asset/road-assets/{id}`. Step 4b `/new-endpoint` **N/A**. **Cấm** invent detail controller / ERP.*.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-tai-san-tra-cuu-detail.md` | sheet · UI · API · GAP |
| CTX-02 | parent list `cuc-tai-san-tra-cuu` | entry row → detail |
| DEM-01 | Design next · `specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html` `#sc-cuc-tai-san-tra-cuu-detail` | iOS 390×844 |
| DEM-02 | Design next · `…/android/index.html` `#sc-cuc-tai-san-tra-cuu-detail` | Android 412×915 |
| WEB | `AssetSearchDetailPage.tsx` · `data-testid=cuc-tai-san-tra-cuu-detail` · PH-10 | SSOT zones + copy |
| LOOKUP | `ASSET_SEARCH_LOOKUP_STATIC` · `assetTypeLabel` · status.* | labels |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-tai-san-tra-cuu-detail-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/cuc-tai-san-tra-cuu-detail-bff-endpoints.md` | BFF |
| DA-03 | `specs/_data-analy/cuc-tai-san-tra-cuu-detail-action-tree.md` | 1 sheet + sibling enqueue |
| DA-04 | `specs/_data-analy/cuc-tai-san-tra-cuu-detail-real-data.md` | §A+§B bind |
| COMPACT | `handoff/data_analy-compact.md` | prior · status done |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `RoadAssetsMobileController` | `mobile-bff/api/v1` |

## 5. Screens + control map (ids)

**Screen:** `#sc-cuc-tai-san-tra-cuu-detail` · zone `PH-10` · `tabs: none`

| Field / zone | VN | controlHint | Notes |
|--------------|----|-------------|-------|
| pageTitle | Chi tiết tài sản | Text | LOOKUP `detailTitle` · TopBar |
| navBack | (chrome) | BackButton | → list `cuc-tai-san-tra-cuu` |
| loading | Đang tải… | Progress | LOOKUP `loading` |
| emptyMiss | Không tìm thấy tài sản. | EmptyChrome | LOOKUP `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | `data-field=errorRetry` · re-GET |
| errorToast | (API / loadError) | Toast | catch · **cấm** fake 200 |
| field.code | Mã | DetailField RO | hide-null |
| field.name | Tên | DetailField RO | hide nếu = code / empty |
| field.type | Loại | DetailField RO | `assetTypeLabel` |
| field.route | Tuyến | DetailField RO | `shownRouteName` |
| field.km | KM | DetailField RO | derived chainage |
| field.status | Trạng thái | DetailField RO | active/inactive/unknown |
| field.gps | Định vị | DetailField RO | lat+lng only |
| field.updated | Cập nhật | DetailField RO | ICT display |
| btnPinMap | Xem trên bản đồ | PrimaryButton | `data-field=detail.pinMap` · disabled !coords |

**OUT UI:** Filter Zone C · export toolbar · Edit/Save · FAB · list search · embed map.

## 6. Action tree (1 action = 1 feature)

```
cuc-tai-san
└── cuc-tai-san-tra-cuu
    └── cuc-tai-san-tra-cuu-detail   ← thisAction · owner · task_abf2ac55
        ├── (GET detail)             ← cùng slug · BFF · **cấm** enqueue
        ├── (fields RO hide-null)    ← controlHint · **cấm** enqueue
        ├── (retry)                  ← cùng slug · **cấm** enqueue
        ├── (back)                   ← pop list · **cấm** enqueue
        └── pinMap → gis             ← reuse ban-do/gis · pending_confirm · **cấm** auto start
```

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-tai-san-tra-cuu-detail` | Open detail sheet | **this turn** |
| `cuc-tai-san-tra-cuu` | stay list (back) | **không** (parent reuse) |
| `ban-do` / gis | pin map focus | **pending_confirm** · `GAP-MOB-ACT-06` |
| `hoat-dong-tai-san-tra-cuu-detail` | twin route | **pending_confirm** · **cấm** auto start |
| `dang-nhap` | auth gate | **không** enqueue (chrome) |

## 7. API bind (P1)

| Method | Path | Notes |
|--------|------|-------|
| GET | `asset/road-assets/{id}` | BFF `RoadAssetsMobileController.GetById` · prefix `mobile-bff/api/v1` · **write=—** |

**OUT:** POST/PUT/DELETE · invent resource · list query trên detail · ERP.*.

## 8. Real-data AC (PO)

| ID | Criterion |
|----|-----------|
| RD-01 | Appear = GET thật `{id}` · **cấm** demoItems SSOT |
| RD-02 | §B hide-null fields khớp control-hint |
| RD-03 | pinMap nav gis khi coords · disabled !coords |
| RD-04 | empty/404/error + retry · **cấm** fake 200 |
| RD-05 | Guest → login · **không** GET |
| RD-06 | **cấm** write AC / typed CRUD |

## 9. Device AC

| ID | Area | Criterion |
|----|------|-----------|
| AC-D-01 | Dual | iOS 390×844 + Android 412×915 · parity copy |
| AC-D-02 | Safe area | TopBar + bottom pin không clip |
| AC-D-03 | Touch | pinMap / retry ≥44pt |
| AC-D-04 | Orientation | P1 portrait |
| AC-D-05 | Offline | error + retry · **cấm** hardcode DTO |
| AC-D-06 | Token | Keychain / Encrypted · guest → login |
| AC-D-07 | GPS display | RO lat/lng · **không** request location |
| AC-D-08 | Map | nav only · **không** embed P1 |
| AC-D-09 | Biometric | N/A |
| AC-D-10 | Tab | `tabs: none` · 1 surface sheet |
| AC-D-11 | Camera | N/A |
| AC-D-12 | Push | N/A |
| AC-F-01 | Appear signed-in + id | GET by id · loading · bind hide-null |
| AC-F-02 | Guest | Navigate login `next=/cuc/tai-san/tra-cuu` · **không** GET |
| AC-F-03 | Missing id | failed + detailMiss + retry |
| AC-F-04 | 404 / null | detailMiss + retry |
| AC-F-05 | Error | loadError/toast + empty + retry · **cấm** demoItems |
| AC-F-06 | pinMap coords | enabled → `/gis?focus={id}` |
| AC-F-07 | pinMap no coords | disabled |
| AC-F-08 | Back | pop list `cuc-tai-san-tra-cuu` |

## 10. Handoff Design / SA / TL

| Role | Slash | Need from PO |
|------|-------|--------------|
| Design | `/agent-design-mobile` | zone PH-10 · dual proto · controlHint §5 · pin disabled · **cấm** FAB/CRUD/export/embed map |
| SA | `/agent-sa-mobile` | path `asset/road-assets/{id}` · RO only · **không** migration · Step 4b N/A |
| Team-lead | `/agent-team-lead-mobile` | T-* DEFER · dual Dev · BFF reuse GetById |
| Dev | `/agent-dev-ios` + `/agent-dev-android` | wire BFF · hide-null · **cấm** mock SSOT |
| QA | `/agent-qa-mobile` | Maestro slug only · e2eQa queued |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T05:40:00.000Z` |
| priorContentHash | sha256:9bbb10c0+529c0371+road-assets-id-detail · real sha256:9bbb10c0+529c0371+real-detail-id |
| versionGate | ok |
| taskId | `task_abf2ac55` |
| status | confirmed |
| autoApprove | ON |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
