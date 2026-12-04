# PO — Requirement — web-rmms-ph-plan-info

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-info` |
| title | Thông tin chung |
| role | `po` |
| status | `done` |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO opt) · **không** ERP Kind B · **không** master write P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-plan-info` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| productRoute | `/cuc/ke-hoach/thong-tin` |
| twinHub | `/hoat-dong/ke-hoach` · twin list `/hoat-dong/ke-hoach/thong-tin` |
| phoneFrame | `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Maintenance `work-orders` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · `:5202` |
| analyHash | `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| taskId | `task_52ba63bd` |
| priorAnalyTask | `task_a5ac705f` |
| writtenAt | `2026-11-14T07:13:30.662Z` |
| autoApprove | ON |
| e2eQa | queued → `/agent-qa*` |
| this role | `po` · `/agent-po` |
| requestSource | run packet `task_52ba63bd` · `/agent-qldb-workflow` · `roleOnly=po` · source `qldb_implement` |

> Analy reuse HARD: hash skip · **cấm** re-scan demo · inventory + controlHint + real-data §A+§B từ `_data-analy`.  
> Labels: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
> Packet `new_page` + MFE Asset = **sai** → **`edit_page`** · Mobile (NOTE-SCOPE).

## 1. Goal

Wire **1 nút** hub kế hoạch `planInfo` («Thông tin chung») → danh sách work-orders Live (RO, **không** `workType`) trên phone Activity.

| In | Out |
|----|-----|
| Hub `/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach`: hàng `planInfo` · bỏ `placeholder` trên **đúng 1** hàng · Nav → list | Đụng zone1–4 / routine / periodic / emergency · thêm nút placeholder khác |
| List(+detail RO opt) Live `GET …/maintenance/work-orders` · product `/cuc/ke-hoach/thong-tin` · alias `/web-rmms-ph-plan-info` · twin list | Mock list · invent PlanInfo* · ERP filter bar · Web BFF client · `workType=` trên slug |
| Auth: chưa token → `/dang-nhap?next=<list-path>` · **giữ mở** `/cuc` + `/cuc/duong-day-nong` | Gate public home/hotline · native iOS/Android · phone vào MFE desktop |
| ProgressPercent **RO display only** | POST/PUT/DELETE / progress write P1 (peer `web-rmms-mnt-*`) |

## 2. changeScope confirm

`changeScope=edit_page` — bác packet `new_page`+Asset. Delta: wire hub CTA 1 hàng + mount list(+detail RO opt). Master = no demo · DEM **N/A**.

### Current vs New

| Area | Current | New |
|------|---------|-----|
| Hub planInfo | thẻ · phụ «Chưa có màn hình.» · không Nav | giữ nhãn LOOKUP `planInfo` · bỏ `placeholder` hàng đó · Nav → list |
| List | chưa có `/cuc/ke-hoach/thong-tin` | Live list · alias std · twin path |
| Siblings | zone/routine/periodic/emergency placeholder | **không đụng** |
| API | — | GET work-orders **không** workType · write Out P1 |

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | ≤430px |
| PH-HUB | `/cuc/ke-hoach` | row `planInfo` · copy LOOKUP · bỏ `placeholder` · Nav → `/cuc/ke-hoach/thong-tin` |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng `PlanHubPage` · cùng 1 nút wire |
| PH-LIST | `/cuc/ke-hoach/thong-tin` | product list · alias `/web-rmms-ph-plan-info` |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/thong-tin` | cùng list component |
| PH-01 | list top | back → hub · title = copy `planInfo` |
| PH-02 | search (opt) | Text/Search · `search` → reload GET |
| PH-03 | list rows | Code · Title · RouteName · WorkType · Status · DueAt · ProgressPercent · pager |
| PH-04 | empty/error | empty LOOKUP · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → `/:id` detail RO opt |
| PH-10 | detail RO | Text RO DTO · back → list · **không** write |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/ke-hoach/thong-tin` (twin next tương ứng) |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out zones:** zone1–4 · planRoutine · planPeriodic · planEmergency · invent PlanInfo* · ERP Kind B · map · GPS bắt buộc · native · routes cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

Sheet ref (ids only): `docs/img/layout/home-support.jpg` · `layout-10-11.jpg`.

## 4. Grid / List AC (packKind=list)

Kind B desktop grid (`po-design-grid-standard` · `LinErpListFilterBar` · DES-GRID-*) = **N/A** — phone list · **GAP-PO-GRID-01** satisfied by explicit N/A + phone AC.

| AC | Rule |
|----|------|
| AC-L1 | Phone list · **không** LinErpListFilterBar / DES-GRID-* / Kind B |
| AC-L2 | Single search box · server `search` · **cấm** multi-field ERP filter bar (`filter-bar-layout-hard` N/A on phone) |
| AC-L3 | Rows bind Live DTO: Code · Title · RouteName · WorkType · Status · DueAt · ProgressPercent |
| AC-L4 | Pager `page`/`pageSize` · empty + error toast retry |
| AC-L5 | Detail RO optional · GET `{id}` · **cấm** invent fields · **cấm** write |
| AC-L6 | filterBar = **N/A** (confirm) · **cấm** `workType=` query trên slug này |

## 5. Auth / Public AC

| AC | Rule |
|----|------|
| AC-A1 | List/detail cần session · thiếu → replace login `next=` list path |
| AC-A2 | `/cuc` + `/cuc/duong-day-nong` **giữ mở** |
| AC-A3 | **Cấm** silent ok khi API fail · toast retry |

## 6. Leave / alert (HARD)

| AC | Rule |
|----|------|
| AC-LV1 | List/detail P1 = RO · dirty leave **N/A** (không form write) |
| AC-LV2 | Mọi confirm/error UI → toast / Modal · **cấm** native `alert`/`confirm` · **GAP-PO-LEAVE-01** |

## 7. Data / API (cite Live — P1 ship RO)

| Method | Path | P1 |
|--------|------|-----|
| GET | `mobile-bff/api/v1/maintenance/work-orders` | **ship** list · query `search`/`page`/`pageSize` · **cấm** `workType=` |
| GET | `…/maintenance/work-orders/{id}` | **ship** detail RO opt |
| GET | `…/maintenance/work-orders/init-data` | cite / optional labels — **không** bắt buộc P1 |
| POST/PUT/DELETE | work-orders* | **Out** P1 |

**Cấm** invent PlanInfo domain/controller · **cấm** ERP.* · **cấm** mock SSOT khi BFF GET có · **cấm** Web BFF base client · **cấm** map nhãn tờ → AllowedWorkTypes.

## 8. ControlHint cite (from analy)

| uiField | controlHint | notes |
|---------|-------------|-------|
| hub.planInfo | Button/Nav | LOOKUP `planInfo` · → list · bỏ placeholder hàng đó |
| list.search | Text/Search | `?search` |
| list.* | Text RO / Badge / Date | WorkOrderDto fields |
| pager | Pager | page/pageSize |
| detail.* | Text RO | GET {id} |
| auth.gate | Navigate | `/dang-nhap?next=` |

CTX-01: `docs/context/features/web-rmms-ph-plan-info.md` · DEM: **N/A** · real-data §A+§B: **PASS**.

## 9. Leave (scope HARD)

- **Cấm** re-scan demo / crawl CTX (hash skip · **GAP-PO-DEMO-RESCAN-01**).
- **Cấm** đụng sibling zone/routine/periodic/emergency placeholders.
- **Cấm** hardcode VN · invent PlanInfo* · ERP Kind B · GPS fake · browser MapService.
- **Cấm** truyền `workType=` trên slug plan-info.
- Open → SA: **GAP-PH-DOMAIN-MAP** (slug row Maintenance) · Design/Dev: **GAP-PH-ROUTE-ALIAS**.

## 10. DoD (PO → Design)

1. `changeScope=edit_page` · `packKind=list` confirmed.
2. 1 nút only · zones PH-* id đủ · Grid AC-L1…L6 · Leave AC-LV*.
3. Live list RO DoD · auth next · public keep · twin hub.
4. Analy inventory copied · hash match · no demo rescan.
5. Handoff Design: phone 430 · prototype + reviewUrl · hub→list · control-map từ controlHint.
6. Compact `handoff/po-compact.md` ≤5KB written.
7. autoApprove ON → gate PO confirm · chain Design.

## 11. Handoff Design

| Item | Value |
|------|-------|
| zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-LIST-TWIN · PH-01…05 · PH-10 · PH-AUTH · PH-PUBLIC |
| Pattern | Mobile Full list(+detail RO) · **không** Modal/Slideout ERP |
| controlHint | hub.planInfo Button/Nav · search · list DTO RO · pager · detail RO |
| grid_standard | **N/A** Kind B · phone AC-L1…L6 |
| reviewUrl | Design chốt |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| prototype | phone 430 · sheet home-support / layout-10-11 |
| out | Kind B · siblings · write · workType filter · invent controller |
| devSlash | `/agent-dev` (list) |

## 12. Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `workflowVersion=2026.09.19.02` · `rulesVersion=2026.11.14.4` · `contentHash=sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` · `changeScope=edit_page` · `packKind=list` · `writtenAt=2026-11-14T07:13:30.662Z` · `versionGate=ok`
