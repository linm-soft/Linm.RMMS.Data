# PO — Requirement — cuc-phien (mobile · Tuần kiểm list)

| Field | Value |
|-------|-------|
| feature | `cuc-phien` |
| title | [Mobile] [Cục] -> Tuần kiểm (phiên) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`list`** (drilldown read-only · **không** Kind B ERP grid full) |
| formPattern | **N/A** (read-only list · no form submit) |
| stack | `native_dual` |
| thisAction | **List phiên tuần kiểm theo khu + kỳ** `#sc-cuc-phien` only · entry `cuc-van-hanh` tile inspect · **cấm** gộp `tuan-kiem-mo-dot` / `tuan-kiem-so` / findings / `cuc-tuan-tuan-kiem` |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_66ddccab` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-phien` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / e2e ở role PO |
| prior | data-analy **confirmed** · `specs/_data-analy/cuc-phien-control-hint.md` · `cuc-phien-bff-endpoints.md` · `cuc-phien-action-tree.md` · `cuc-phien-real-data.md` · contentHash `sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d` · compact `handoff/data_analy-compact.md` · **hash skip** — **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T15:46:30.000Z` |
| taskId | `task_66ddccab` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent path ≠ `patrol/sessions` · invent POST/CRUD trên slug · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · watermark «Gói N» / «gen realapp» · device label «iPhone» · badge P1/P2 · AC tap-cycle tín hiệu · invent FAB / export / Kind B toolbar full khi web không có · invent status chip (`coveragePercent`) · ship `demoItems` SSOT · re-scan demo HTML (`GAP-PO-DEMO-RESCAN-01`) · e2e / start:std / Step 4b ở PO.

## 1. Goal

Màn **Tuần kiểm** native dual (iOS SwiftUI + Android Compose): nhận query `zone`/`from`/`to` từ hub **Vận hành Cục**, GET list phiên tuần kiểm qua Mobile.Bff → `patrol/sessions` (`patrolType=Tuần kiểm` · pageSize 500 · max 20 pages), hiển thị hàng `code|route|plannedDate`, empty/error/retry. Persona: Cục / vận hành hiện trường. App chỉ `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · `mfeStdUrl` · mock array SSOT.

**≠** mở đợt (`tuan-kiem-mo-dot`) · **≠** sổ (`tuan-kiem-so`) · **≠** findings / `cuc-tuan-tuan-kiem`.

**1 action = 1 feature.** Slug `cuc-phien` = screen `#sc-cuc-phien` `data-testid=cuc-inspect`. Query / list / empty / error / retry / back = **cùng slug** — **cấm** enqueue (`GAP-MOB-ACT-07`).

Entry: `cuc-van-hanh` card/tile **Tuần kiểm** (`dashboardLinks.inspect`) → push `#sc-cuc-phien` với query `zone`/`from`/`to`.

## 2. changeScope `new_page`

Pack **màn list mới** native theo data-analy (`changeScope=new_page`). Web `CucInspectListPage` đã live · native chưa có `#sc-cuc-phien`.

| Layer | Current (native) | New |
|-------|------------------|-----|
| Entry | `cuc-van-hanh` hub (peer) | Tile inspect → push `#sc-cuc-phien` + query |
| Screen | — | Full list `#sc-cuc-phien` · title Tuần kiểm |
| Data | — | GET BFF `patrol/sessions` · **cấm** `demoItems` |
| Filter | — | Query entry only · **không** invent `LinErpListFilterBar` |
| Row | — | display only · **không** nav detail |
| Demo HTML | N/A (STATUS) | Design dual `#sc-cuc-phien` · web SSOT parity |

**OUT:** POST sessions · row detail · export · status chip · Kind B CRUD toolbar.

## 3. DoD (đo được)

1. Dual native: iOS + Android — cùng zone `#sc-cuc-phien`: TopBar title **Tuần kiểm** · back → `cuc-van-hanh` · list rows · empty/error/retry. Proto frame iOS 390×844 · Android 412×915 · **parity copy VN**. `tabs: none` (`GAP-TAB-01`). **Cấm** badge P1/P2 · segment · FAB.
2. Appear với query đủ (`zone`/`from`/`to`) → GET `patrol/sessions` (`patrolType=Tuần kiểm` · `zoneOrgCode` strip `khu:` · `fromDate`/`toDate` · pageSize **500** · paginate đến hết / max **20** pages) · bind rows.
3. Missing query → error + **Thử lại** · **không** GET · items=[].
4. 0 items → empty LOOKUP `route.empty` («Chưa có đoạn tuyến tuần kiểm trong khu này.»).
5. 4xx/5xx / network → error LOOKUP `loadError` + **Thử lại** (re-GET) · **cấm** fallback `demoItems`.
6. Row: title = `code` fallback `route` (≥16) · meta = `route · plannedDate` (13) · **không** tap-nav · **cấm** invent status chip.
7. Typography: label/tab **13** · field/title row **≥16** (`typography-analy-qa`).
8. Kit: `LinmTopBar` · `LinmList` / `LinmListRow` · `LinmSecondaryButton` (retry) · EmptyChrome · **cấm** invent kit/icon không có trên web (`GAP-MOB-ACT-05`).
9. App chỉ `{BffPrefix}` · path `patrol/sessions` · **cấm** gọi `:5101` trực tiếp · **cấm** invent resource.
10. Dev (sau): iOS `xcodegen`+`xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · BFF `dotnet build` PASS — **cấm** yarn web build/e2e ở Dev ngoài gate.
11. QA (sau): Maestro slug `cuc-phien` only · live sim+emulator · store PNG `qa/store/cuc-phien` · **cấm** e2e web · **cấm** sibling in-scope.
12. BE align: reuse Signed `patrol/sessions` · Step 4b **Skip** · **cấm** migration / ERP.* ở mọi role slug này.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-phien.md` | feature · list tuần kiểm |
| CTX-02 | `docs/context/features/cuc.md` | peer hub public — **OUT** gộp |
| CTX-03 | `docs/context/features/tuan-kiem-context.md` | peer chuỗi tuần kiểm — **OUT** gộp AC |
| DEM-01 | **N/A** (STATUS · hash skip) | web SSOT thay demo HTML |
| DEM-02 | Web `CucInspectListPage.tsx` `data-testid=cuc-inspect` | SSOT visual / bind |
| DEM-03 | `specs/cuc-phien/ui/prototype/{ios,android}/index.html` `#sc-cuc-phien` | Design tạo dual |
| DES | `DES-MOB-CUC-PHIEN` | IA list · Design chốt |
| STR | `CUC_LOOKUP_STATIC` `dash.inspect` `loadError` `retry` `route.empty` | VN copy |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/cuc-phien-control-hint.md` | controlHint · tech · tabs |
| DA-02 | `specs/_data-analy/cuc-phien-bff-endpoints.md` | BFF table |
| DA-03 | `specs/_data-analy/cuc-phien-action-tree.md` | 1 action · share |
| DA-04 | `specs/_data-analy/cuc-phien-real-data.md` | §A–§F · §B PASS |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `mobile-bff/api/v1` proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | Patrol · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / List / Secondary |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + CTX (hash skip).

## 5. controlHint (PO chốt — Design map kit)

Nguồn DA-01 `#sc-cuc-phien`. UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| title | Tuần kiểm | Text | * | `LinmTopBar` title | LOOKUP `dash.inspect` |
| navBack | (chrome) | BackButton | * | `LinmTopBar` | pop → `cuc-van-hanh` |
| filterZone | khu · kỳ | QueryParams | * | entry contract | URL `zone`/`from`/`to` · **không** filter bar |
| list | danh sách phiên | List | * | `LinmList` | GET sessions |
| rowTitle | code \|\| route | Text | * | `LinmListRow` title | ≥16 · prefer `code` |
| rowMeta | route · plannedDate | Text | | `LinmListRow` subtitle | 13 |
| empty | Chưa có đoạn tuyến tuần kiểm trong khu này. | EmptyChrome | | empty state | LOOKUP `route.empty` |
| errorMsg | Không tải được số liệu. | Text | | error block | LOOKUP `loadError` |
| btnRetry | Thử lại | Button | | `LinmSecondaryButton` | re-GET |
| loading | (busy) | Progress | | chrome | busy |

### Entry (parent — không control riêng slug)

| Field | VN | Notes |
|-------|----|-------|
| tileInspect | Tuần kiểm | `cuc-van-hanh` · `dashboardLinks.inspect` → query + push |

## 6. BFF (PO chốt — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| Session list | GET | `patrol/sessions` | **yes** · query `patrolType=Tuần kiểm` · `zoneOrgCode` · `fromDate` · `toDate` · `page` · `pageSize=500` |
| Retry | GET | `patrol/sessions` | **yes** |
| Query filter | — | — | entry params · không API riêng |
| Nav back | — | — | local → `cuc-van-hanh` |
| GET by id / POST / findings / sổ | * | sibling paths | **OUT** |

**Cấm** dedicated Mobile PatrolSessionsController fork · DbContext trên BFF · ERP.*.

### Bind map — khớp real-data §B

| uiField | → Wire |
|---------|--------|
| zoneOrgCode / fromDate / toDate | query → GET filter |
| items[].code / route / plannedDate | GET `patrol/sessions` |
| empty / errorMsg / btnRetry | LOOKUP · 0 / fail / re-GET |
| write field | **—** toàn bộ (read-only) |

## 7. Open questions — PO chốt (autoApprove=ON)

| ID | Question | Decision (PO) |
|----|----------|----------------|
| GAP-MOB-CUCPH-01 | CTX missing | **DONE** — tạo `docs/context/features/cuc-phien.md` |
| GAP-MOB-CUCPH-02 | Filter bar Kind B? | **P1 skip** — web không có · query entry only (`GAP-FILTER` N/A invent) |
| GAP-MOB-CUCPH-03 | Row tap detail? | **OUT** — web display-only · **cấm** invent |
| GAP-MOB-CUCPH-04 | Status chip DTO? | **OUT** — web không render · **cấm** invent |
| GAP-MOB-CUCPH-05 | Demo HTML | **N/A** hash skip · Design dual từ web SSOT |
| Sibling enqueue | mở đợt / sổ / findings | **none** (`GAP-MOB-ACT-06/07`) |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A** |
| UNCLEAR | — | **none** |
| Step 4b | migration | **Skip** — Signed endpoint · **cấm** ở PO |

## 8. Screens (REQUIRED)

| Surface | Demo | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|------|---------|----------|------------------------------|------------|
| Tuần kiểm list | `#sc-cuc-phien` · web `cuc-inspect` · iOS+Android | **Screen** list read-only | display GET | load list · empty/error/retry · back hub | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack: Modal/Sheet form · Kind B CRUD · export · row detail route.

## 9. Device AC (REQUIRED)

| Case | AC |
|------|----|
| GPS | **N/A** (tech: no) |
| Camera / biometric / push / map | **N/A** |
| Offline / network fail | error `loadError` + retry · **cấm** hardcode list |
| Leave-dirty | **N/A** (read-only · không form dirty) |
| Native alert | **cấm** — toast/inline error only |
| Typography | label **13** · field/row title **≥16** |
| Tab order | `tabs: none` |
| Dual parity | cùng copy VN · cùng zone ids · chrome OS OK (back style) |
| Token | auth surface dưới `/cuc/:khu/van-hanh` · yes |

## 10. Grid list AC (list pack · **mobile drilldown** — Kind B full **N/A**)

| Area | Acceptance |
|------|------------|
| **Shell** | TopBar + list body + empty/error — **không** DES-GRID-A…D ERP shell |
| **Toolbar FULL** | **N/A** — web không Làm mới/Config/+Thêm · **cấm** invent |
| **Grid menu** | **N/A** — không row menu |
| **Config** | **N/A** |
| **Grid flow** | **N/A** sort/filter panel ERP |
| **Filter Zone C** | **N/A invent** `LinErpListFilterBar` — filter = query từ parent (`filter-bar-layout-hard` **không apply** invent) |
| **Form pair** | **N/A** — no Create/Edit trên owner |
| **Tree?** | no |
| **SSOT Design** | dual native prototype `#sc-cuc-phien` · parity web `cuc-inspect` · **cấm** clone `shared-grid-example` Kind B full |

**grid_standard:** `mobile_list_readonly` · **không** `shared_grid_example` Kind B.

## 11. KPI / DoD summary

| KPI | Pass |
|-----|------|
| Màn mở = data thật GET sessions | không `demoItems` |
| Query contract | thiếu → error không GET |
| Empty/error/retry | LOOKUP đúng |
| 1 action | chỉ list owner |
| Dual | iOS + Android cùng zone |

## 12. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| requirement | `specs/cuc-phien/po/requirement.md` |
| compact | `specs/cuc-phien/handoff/po-compact.md` |
| control-hint / real-data | `_data-analy/cuc-phien-*` |
| Screens | `#sc-cuc-phien` · Pattern Screen list · formPattern N/A |
| grid_standard | mobile_list_readonly · **cấm** Kind B invent |
| Leave | N/A read-only |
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
| generatedAt | `2026-11-18T15:46:30.000Z` |
| priorContentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
| sources | cuc-phien-control-hint · real-data · action-tree · bff · CucInspectListPage · URL-MAP `/cuc/phien` |
