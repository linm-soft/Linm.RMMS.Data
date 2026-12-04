# SA — Solution — cong-viec (mobile list · GV-W)

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| title | [Mobile] Danh sách công việc |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_a74ee244`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** push `#sc-cong-viec` · zone `DES-MOB-CV-LIST` / `GV-W` · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` |
| domain | **Maintenance** work-orders GET list + Integration road-routes · **cấm** invent `api/v1/cong-viec` / `CongViecController` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#GV-W` · `handoff/design-compact.md` · `task_05bc0753` · `design_confirm=approve` · contentHash `sha256:cong-viec-design-list-20261120a` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_d402cb21` · AC-CV-01..18 |
| prior · data_analy | **confirmed** · `_data-analy/cong-viec-control-hint.md` · `cong-viec-bff-endpoints.md` · `cong-viec-action-tree.md` · `cong-viec-real-data.md` · `handoff/data_analy-compact.md` · bffContentHash `sha256:cong-viec-bff-20261120` |
| autoApprove | **ON** |
| e2eQa | ON — queued QA · `yarn e2e-qa-mobile` · **cấm** role SA chạy e2e / `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| requestSource | run packet `task_a74ee244` · `/agent-qldb-workflow-mobile` · roleOnly=`sa` · `/agent-sa-mobile` |
| taskId | `task_a74ee244` |
| confirmedBy | agent autoApprove · `task_a74ee244` |
| updatedAt | `2026-11-20T04:30:00.000Z` |
| thisAction | **List GV-W only** · GET `maintenance/work-orders` · GET `integration/road-routes/search` (filter sheet) · orgBand · hub qlHat · peer-nav siblings · **cấm** typed CRUD / export / gộp sibling |

**Cấm:** invent `api/v1/cong-viec` / `CongViecController` · fork `WorkOrderDto` mobile-only · app `:5101` · DbContext trên Mobile.Bff · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` / LAN IP store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · gộp sibling (`GAP-MOB-ACT-01/02`) · start `pending_confirm` (`GAP-MOB-ACT-06` / GAP-F-CV-04) · re-scan demo · Write MFE/native ở role SA · fake GET 200 / fake rows khi offline.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (list = **no write queue** · GET fail → empty/error toast · **cấm** fake rows).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Maintenance · `WorkOrdersController` · table `rmms_work_orders` · Integration road-routes |
| API downstream | `GET api/v1/maintenance/work-orders` · `GET api/v1/integration/road-routes/search` · optional `GET …/init-data` **P2** |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` · path `maintenance/*` · `integration/*` |
| App | iOS `ApiClient` · Android Retrofit/`ApiService` · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | detail GET-by-id · progress POST · comments · estimate/create · assign form mutate · Kind E summary · SignalR · export |

### Route decision

| | Choice |
|--|--------|
| Slug | `cong-viec` → **list** · 1 màn `#sc-cong-viec` · zone `GV-W` |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET maintenance/work-orders?page=1&pageSize=50` (+ filter query) · `GET integration/road-routes/search` khi mở filter sheet |
| Init-data | `GET maintenance/work-orders/init-data` · **P2** — **cấm** bắt buộc P1 |
| Step 4b | **N/A** — reuse Signed endpoints live · **cấm** `/new-endpoint` |
| Rationale | Live Maintenance list + road-routes đủ GV-W · BFF proxy passthrough · **cấm** invent cong-viec path |

---

## BFF / API contract (từ analy — **cấm** invent)

Nguồn: `_data-analy/cong-viec-bff-endpoints.md` · `cong-viec-real-data.md` §B · peer cite `web-rmms-work` / `mnt-list`.

| Action / zone | Method | App `{BffPrefix}` path | Downstream | P1 |
|---------------|--------|------------------------|------------|-----|
| WO list · `GV-W` | GET | `maintenance/work-orders` | `WorkOrdersController.GetList` | **yes** · `page=1` · `pageSize=50` |
| Route options · `filter.sheet` | GET | `integration/road-routes/search` | Integration | **yes** khi mở sheet |
| Init lookup | GET | `maintenance/work-orders/init-data` | `GetInitData` | **P2** only |
| Card → detail | — | — | local nav | sibling `cong-viec-detail` · **không** mutate list |
| Hub assign · `row-mnt-hub` | — | — | local nav | qlHat only → `/van-de` hoặc `?mode=assign` · **≠** list API |
| Peer icons · `act.*` | — | — | local nav | sibling toast/nav · **không** API trên slug này |
| Offline / error | — | — | local | empty · toast · **cấm** fake GET 200 |

### Query passthrough (list)

`search` · `status` · `workType` · `routeName` · `incidentId` · `fromDate` · `toDate` · `group` · `overdue` · `page` · `pageSize`

Mobile P1: `page=1` · `pageSize=50` · default `fromDate`/`toDate` = **today ICT** · `overdue=1` clears `status` · search **server** debounce (GET `search`).

### Response shape (live)

`ApiResponse<WorkOrderPagedResult>` → `data.items[]` = `WorkOrderDto` · `data.summary?` = `OrgManagerSummary` → orgBand:

| DTO field | Card / band bind |
|-----------|------------------|
| `title` / `code` | card title |
| `routeName` · `kmStart`/`kmEnd` | facts tuyến |
| `teamName` · `assigneeName` | assign line (cấm AssignerName) |
| `khuName` · `vanPhongName` · `phongName` | org facts |
| `status` | status VN + chrome |
| `dueAt` · `createdAt` · `progressPercent` | facts / range |
| `incidentId` · `incidentCode` | meta sự cố |
| `summary` | orgBand |

**Cấm** invent DTO / fork mobile-only aggregate.

### OUT slug `cong-viec` P1 (sibling / web)

| Method | Path | Owner |
|--------|------|-------|
| GET | `maintenance/work-orders/{id}` | `cong-viec-detail` |
| POST | `maintenance/work-orders` | `uoc-luong` / assign |
| POST | `…/{id}/progress` | `cong-viec-tien-do` |
| POST | `…/{id}/complete` | sibling nghiệm thu |
| GET/POST | `…/{id}/messages` · comments | `cong-viec-trao-doi` |
| GET | `maintenance/summary` | Kind E — **OUT** |
| * | web-bff `maintenance/**` | web only |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| HTTP app | `ApiClient` iOS · `ApiService` Android | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + `X-Company-Id` + `X-Timezone` |
| DTO | reuse `WorkOrderDto` wire · **cấm** fork | map → UI list card |
| Kit | LargeTitle/TopBar · funnel · orgBand · SearchField · HubRow · ListCard · IconButton · BottomSheet · Empty/Toast | Design `kit_missing_confirm=implement_kit` · **cấm** raw List/M3 NavBar |
| Persist | no-parent-json-field | list **không** ghi inventory JSON · **không** queue write |
| Tab | shell Work / Home «Công việc» = entry · in-screen tabs **none** | back → `trang-chu` |
| Peer | `mnt-list` · `web-rmms-work` cite | **không** overwrite peer |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | display local · default today ICT filter · header `X-Timezone` | `/review-timezone-implement` | |
| XCO | **xco_na** | list current-company via BE + headers | `/implement-view-cross-company` | |
| SHARE | **n/a** | đọc existing `rmms_work_orders` · **không** bảng mới | `/implement-shared-table` | migration **không** |
| Offline | **no write queue** · list **vẫn mở** | GET fail → empty + toast error/offline · **cấm** fake rows | offline-sync | real-data §E |
| GPS | **n/a** | — | — | sibling `cong-viec-tien-do` |
| Camera | **n/a** | — | — | sibling progress |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên list | GAP-SA-STORE-01 | **cấm** localhost/LAN · family `1` **cấm** iPad |
| Step 4b | **N/A** | reuse GET work-orders + road-routes | — | **cấm** `/new-endpoint` |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-20T04:30:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** — existing `WorkOrderEntity` / `rmms_work_orders` |
| API shape | paged `WorkOrderDto` scalars + optional `summary` |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET …/maintenance/work-orders` | BE + Mobile.Bff proxy | **Giữ** · app path `maintenance/work-orders` |
| `GET …/integration/road-routes/search` | live | **Giữ** · filter sheet open |
| `GET …/init-data` | live | **P2** — **không** bắt buộc P1 |
| Native `#sc-cong-viec` / `GV-W` | **chưa** / stub | **DELTA UI** dual list kit + filter sheet + orgBand |
| Home / shell Work | entry | Nav push list · back `trang-chu` · **cấm** reimplement home |
| `CongViecController` / `api/v1/cong-viec` | **không** | **Cấm** tạo |
| Sibling detail/progress/log/chat/estimate/van-de | pending_confirm | peer-nav/toast P1 · **cấm** start · **cấm** gộp |
| Offline | — | empty/error · **cấm** fake rows (≠ mnt-list demo fallback) |
| `?mode=assign` | in-slug embed | **không** primary list DoD (GAP-F-CV-02 closed) |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-cong-viec` list `GV-W` | LargeTitle · btnFilter · orgBand · search · hubAssign · cards · act.* | query Maintenance list + road-routes + static chrome | `WorkOrder` read-only |
| `filter.sheet` | route/status/date/group/overdue | query GET + road-routes | filter state persist |
| `?mode=assign` embed | — | **OUT** list DoD | assign sibling |

### Field map (ui → dto → store)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Danh sách công việc | — | fixed | LargeTitle |
| btnFilter | Lọc | — | opens `filter.sheet` | toolbar |
| orgBand | summary/group | `summary` | GET list | page.summary |
| search | Tìm kiếm công việc… | `search` | GET debounce | server |
| hubAssign | Giao việc xử lý | — | local | qlHat only |
| card.* | title/org/facts/status | WorkOrderDto | GET | → detail |
| act.chat / progress / log / estimate | peer icons | — | sibling nav/toast | **cấm** API list |
| export / CRUD | — | — | OUT | **cấm** invent |

**Cấm** invent DTO / `api/v1/cong-viec` aggregate.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| Home «Công việc» / shell Work | push `#sc-cong-viec` | `cong-viec` (this) |
| Back | pop `trang-chu` | `trang-chu` reuse |
| btnFilter | BottomSheet filter · GET road-routes + apply list query | same slug |
| search | debounce GET `search` | same slug |
| hubAssign | qlHat → nav `/van-de` hoặc `?mode=assign` · else hide | `van-de` pending_confirm |
| card tap | nav detail | `cong-viec-detail` pending_confirm |
| act.* | peer-nav nếu sibling ship · else toast | siblings pending_confirm |

**Cấm** nav stub giả màn sibling · **cấm** start `pending_confirm` · **cấm** raw `UIAlert` / `AlertDialog` / `window.alert`.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-CV-01 | **closed** — CTX `cong-viec.md` |
| GAP-F-CV-02 | **closed** — `?mode=assign` embed · **không** primary list DoD |
| GAP-F-CV-03 | **closed** — export OUT |
| GAP-F-CV-04 | siblings enqueue `pending_confirm` · **cấm** gộp · **cấm** start |
| GAP-DES-DEMO-RESCAN-01 | **PASS** — hash skip · **cấm** re-scan demo |
| GAP-MOB-ACT-01/02 | **none** — 1 list · không child mutate form |
| GAP-MOB-ACT-05 | Kit reuse / implement_kit per Design |
| GAP-MOB-ACT-06 | Sibling giữ `pending_confirm` |
| GAP-MOB-ACT-07 | Search/filter cùng slug · **không** enqueue |
| GAP-MOB-BFF-01 | **không** hàng mới — GET work-orders + road-routes live đủ |
| GAP-SA-STORE-01 | **cấm** localhost/LAN listing · family `1` **cấm** iPad |
| Offline fake | **cấm** fake rows · empty/error toast |
| Step 4b / T-BE-* | **N/A** |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/CongViec/*` (hoặc `Maintenance/WorkOrders/CongViec/*`) | `presentation/feature/congviec/*` |
| Use case | `FetchWorkOrdersUseCase` · `SearchRoadRoutesUseCase` | same |
| Repo | `WorkOrderRepository` → `GET maintenance/work-orders` · road-routes | same |
| State | items · summary · filter · query · toast · loading · empty/error | same |
| DI | `AppContainer` wire VM | Hilt ViewModel |
| Shell | Home tile + Work tab → push list · back `trang-chu` | same |
| Offline | appear: try GET → fail → empty + toast · **cấm** fake rows | same |
| Role | hubAssign visible iff qlHat | same |

**Cấm** WebView HTML · watermark Gói · device label · hardcode production thay live khi GET OK.

---

## VERIFY GATE (roleOnly=`sa`)

| Check | Result |
|-------|--------|
| be/solution-discovery.md | **PASS** · solution_confirm approve · BFF map analy |
| Design + control-hint + real-data §B | **PASS** · via compact · **cấm** invent API / control |
| be_repo_confirm | **PASS** · `Linm.RMMS.WebService` · Maintenance · **cấm ERP.*** |
| Step 4b / migration | **N/A** — reuse GET work-orders + road-routes |
| yarn build / e2e / start:std | **SKIP** (cấm role SA) |
| Write MFE / native | **SKIP** (cấm role SA) |
| Chain other role | **SKIP** · GAP-PKT-ROLE-01 |

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `cong-viec` / **`list`** |
| solution_confirm | **approve** |
| BFF | `GET maintenance/work-orders` · `GET integration/road-routes/search` · opt init-data P2 · Step 4b **N/A** |
| Real-data | `_data-analy/cong-viec-real-data.md` §A+§B · **cấm** fake rows |
| Tasks đề xuất | `T-IOS-CV-LIST` · `T-AND-CV-LIST` · `T-KIT` implement_kit · `T-BE` **n/a** |
| Kit | Design kit_missing_confirm=implement_kit |
| Nav | Home/Work → push GV-W · filter sheet · hub qlHat · peer toast/nav · siblings pending |
| Verify (Dev) | iOS `xcodegen` + `xcodebuild` · Android `assembleDebug` · BFF `dotnet build` |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl · **cấm** role SA |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:30:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-sa-list-20261120a |
| designContentHash | sha256:cong-viec-design-list-20261120a |
| bffContentHash | sha256:cong-viec-bff-20261120 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
