# Data-analy — controlHint — web-rmms-ph-plan-z2-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-sudden` |
| title | Khu Quản lý đường bộ 2 — Sửa chữa đột xuất |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` |
| analyzedAt | `2026-11-14T02:35:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-plan-z2-sudden-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Maintenance `work-orders` · Integration `departments`/`org-units` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| mfeStdRoute | `/web-rmms-ph-plan-z2-sudden` |
| productRoute | `/cuc/ke-hoach` (hub) · list target `/cuc/ke-hoach/khu-2/dot-xuat` **chưa mở** |
| twinHub | `/hoat-dong/ke-hoach` · list twin `/hoat-dong/ke-hoach/khu-2/dot-xuat` **chưa mở** |
| taskId | `task_f3bc8513` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **cấm** Nav list · **cấm** map nhãn tờ → `repair`/`inspect`/`emergency` (AllowedWorkTypes literal `emergency` ≠ nhãn tờ «Sửa chữa đột xuất»).

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-plan-z2-sudden.md` | this run · `fd06d555…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual ref only |
| Parent | `docs/context/features/web-rmms-layout.md` | hub plan zones |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | plan-z1…z4 × sudden = **GAP** · cấm map AllowedWorkTypes |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-plan-z2-sudden` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/PlanHubPage.tsx` · routes `cuc/ke-hoach` + `hoat-dong/ke-hoach` | zone `planZone2` · child `emergency` / LOOKUP `planEmergency` · `data-placeholder="1"` · `hubKidFeature` zone2×emergency **chưa** gắn slug (P1 giữ placeholder) |
| API (cite only) | `GET api/v1/maintenance/work-orders?workType=` · AllowedWorkTypes = repair/inspect/emergency | **không** bind Live trên slug · **cấm** map tờ → `workType=emergency` |
| Catalog gần | `GET integration/departments` · `GET integration/org-units` | chưa gắn mã khu 2 |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client |
| DOMAIN-MAP | Maintenance · Integration · peer `web-rmms-work` | **GAP** slug `web-rmms-ph-plan-z2-sudden` |
| Peers | `web-rmms-ph-plan-z1-sudden` · `web-rmms-ph-plan-z2-routine` · `web-rmms-ph-plan-z2-periodic` · `web-rmms-ph-plan-info` | **không** copy Live bind — gap khác |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach` | `planZone2` → kid `emergency` = thẻ · nhãn «Sửa chữa đột xuất» · dòng phụ «Chưa có màn hình.» · `data-placeholder="1"` · **không** Nav · `data-feature`/`data-zone` kid chưa gắn slug | **Giữ nguyên** nhãn LOOKUP `planEmergency` + dòng `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav · Dev có thể gắn `data-feature=web-rmms-ph-plan-z2-sudden` + focus `planZone2Sudden` (meta only · **không** mở list) |
| List | **chưa có** `/cuc/ke-hoach/khu-2/dot-xuat` | **Out P1** — chờ API khu+loại đúng · alias review `/web-rmms-ph-plan-z2-sudden` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Zone siblings | zone1/3/4 × routine/periodic/emergency · zone2 routine/periodic | **không đụng** (1 nút / task) |
| planInfo | đã wire peer | **không đụng** |
| API | — | **không** GET Live bind · **cấm** `workType=repair|inspect|emergency` map tờ |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · zone `planZone2` · kid `emergency` / `planEmergency` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng `PlanHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/ke-hoach/khu-2/dot-xuat` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/khu-2/dot-xuat` | **deferred** |
| PH-STD | `/web-rmms-ph-plan-z2-sudden` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** zone1/3/4 · zone2 routine/periodic · invent PlanZ2Sudden*Controller · ERP filter bar · native · Web BFF · mock list · map AllowedWorkTypes · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.planZone2 | PH-HUB / TWIN | Accordion/Section | LOOKUP `planZone2` · expand only · **không** đổi scope task |
| hub.planEmergency | PH-HUB / TWIN | Placeholder card | LOOKUP `planEmergency` · kid `emergency` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| list.* | PH-LIST | — | **N/A P1** — deferred |
| auth.gate | PH-AUTH | Navigate | replace login `next=` khi cần |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone hub · **không** Kind B |
| filterBar Kind B on hub | **N/A** (CTX) |
| `{feature}-filter-bar.md` | **skip** — phone · N/A Kind B |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map peer | cite only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-WORKTYPE | AllowedWorkTypes = repair/inspect/emergency ≠ nhãn tờ «Sửa chữa đột xuất» (literal `emergency` là bẫy tên) | **giữ placeholder** · **cấm** map workType |
| GAP-PH-ZONE-CODE | Catalog khu (`departments`/`org-units`) chưa gắn mã Khu 2 | SA/BE gắn mã trước khi mở list |
| GAP-PH-LIST-API | Không có GET lọc khu=2 + loại=sudden đúng tờ | **không** invent controller · list deferred |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-plan-z2-sudden` | SA thêm khi có bind Live |
| GAP-PH-ROUTE-ALIAS | product list chưa có vs alias `/web-rmms-ph-plan-z2-sudden` | Design reviewUrl trên hub/alias · Dev **không** mount list P1 |
| GAP-PH-META-ATTR | `hubKidFeature`/`hubKidZone` chưa gắn slug cho zone2×emergency; focus `planZone2Sudden` chưa có | Dev meta-only OK · **không** Nav list |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-SIBLING | zone1/3/4 · zone2 routine/periodic · planInfo | **Out** — task khác |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD **giữ** placeholder + nhãn tờ · **không** Live list P1 · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub card placeholder (không list fake) |
| SA | DOMAIN-MAP khi có API · **cấm** invent PlanZ2Sudden* · **cấm** map workType |
| TL/Dev | **không** wire Nav · **không** mở PH-LIST · **cấm** nút placeholder khác · auth/public giữ · meta `data-feature`/focus OK |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T02:35:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
