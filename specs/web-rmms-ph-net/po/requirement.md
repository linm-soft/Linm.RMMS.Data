# PO — requirement — web-rmms-ph-net

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-net` |
| title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |
| writtenAt | `2026-11-14T04:13:00.000Z` |
| taskId | `task_2e31a3e7` |
| priorTask | `task_b303317a` · data_analy confirmed · hash skip |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO) · phone `max-width: 430px` · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| toolbarExport | **N/A** — phone list RO · **cấm** Excel |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-net` |
| productRoute | `/cuc/mang-luoi` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| codeCurrent | `src/pages/WebRmmsCucPublic/InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts` · **new** list(+detail) under CucPublic |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · `mobile-bff/api/v1` · domain **Integration** (`road-route`) · cite Auth · **cấm ERP.*** |
| priorAnaly | confirmed · compact `handoff/data_analy-compact.md` · control-hint + real-data §A+§B PASS · hash skip · **cấm** re-scan demo |
| autoApprove | ON → Design |

> Labels: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC keys `net`/`netSub`/`wait` — **cấm** hardcode VN mới trên JSX.  
> **Cấm** `new_page` (packet sai) · **cấm** demo HTML / mock SSOT · **cấm** re-scan demo · **cấm** iOS/Android · **cấm** nút placeholder khác · **cấm** invent `PhNet*` · **cấm** Web BFF client base.

## 1. Goal / DoD

**Edit** hub `/cuc/thong-tin`: wire **1 nút** `infoNet` (giữ copy `net`+`netSub`, bỏ `wait`) → product list `/cuc/mang-luoi` (alias std `/web-rmms-ph-net`) · Live Integration `road-routes` RO search/list(+detail) · auth `next=` · giữ public `/cuc` + hotline.

| DoD | Criterion |
|-----|-----------|
| D1 | changeScope=`edit_page` · packKind=`list` · phone ≤430 · **chỉ** nút PH-net · **cấm** placeholder khác |
| D2 | Hub PH-HUB: `InAppLink`/`Navigate` → `/cuc/mang-luoi` · giữ `net`/`netSub` · **bỏ** `wait` / `Chưa có màn hình.` trên hàng đã wire |
| D3 | List PH-01…04: title = copy `net` · back → `/cuc/thong-tin` · search box · rows Code/Name · meta RouteKind/RoadClass · pager |
| D4 | Live `GET …/integration/road-routes/search` (+ optional list/detail `{id}`) · **cấm** mock list khi BFF có · **cấm** invent PhNet* |
| D5 | Empty/error: empty copy + toast retry · **cấm** `window.alert` |
| D6 | Detail PH-10 optional RO · back → list · fields DTO RO only |
| D7 | Auth: chưa token → replace `/dang-nhap?next=/cuc/mang-luoi` (hub giữ `infoLogin`) · **giữ mở** `/cuc` + `/cuc/duong-day-nong` |
| D8 | `/hoat-dong`: **không** có nút PH-net · **no-op** · **cấm** thêm |
| D9 | Client ONLY `mobileApiBase()` / Mobile.Bff `:5202` · **cấm** web-bff · **cấm ERP.*** · **cấm** POST/PUT/DELETE P1 |
| D10 | Labels LOOKUP_STATIC / `useFormOptions` · **cấm** hardcode VN mới |
| D11 | GPS **không** bắt · Map `/ban-do` cite only · **cấm** deep implement map trong task |

## 2. packKind confirm

| | |
|--|--|
| packKind | `list` (queue/STATUS) |
| Surface | **Phone list(+detail RO)** — **không** desktop Kind B grid |
| DES-GRID / LinErpListFilterBar | **N/A** — single search box only |
| toolbar/export Excel | **N/A** |
| Form AC | **N/A** — RO tra cứu · không write form P1 |
| Grid AC | **PASS** (phone list — §4) |
| Report AC | **N/A** |

## 3. Screens / zones (giữ ids analy)

| id | zone | control | AC |
|----|------|---------|----|
| PH-00 | phone frame | Layout ≤430 | frame |
| PH-HUB | `/cuc/thong-tin` `infoNet` | Button/Nav · LOOKUP `net`/`netSub` · bỏ `wait` · → `/cuc/mang-luoi` | hub wire |
| PH-01 | list top | back → hub · title = `net` | nav |
| PH-02 | search | Text/Search · query `search` reload GET | search |
| PH-03 | list | ListRow Code/Name · meta RouteKind/RoadClass · pager | list RO |
| PH-04 | empty/error | Empty copy · Button retry toast · **cấm** alert | empty/error |
| PH-05 | row tap | Button/Nav → `/:id` | nav detail |
| PH-10 | `/cuc/mang-luoi/:id` | Text RO detail · back → list | detail RO |
| PH-AUTH | login gate | Navigate replace `next=/cuc/mang-luoi` | auth |
| PH-PUBLIC | `/cuc` · hotline | **giữ mở** | no-change |

**reviewUrl:** (Design tạo)  
**mfeStdUrl:** `http://localhost:9301/web-rmms-ph-net` · product `/cuc/mang-luoi`  
**sheet cite:** `docs/img/layout/home-support.jpg` (M2 row1 · visual only)

## 4. Grid AC (phone list — mandatory)

| # | Rule | Pass |
|---|------|------|
| G1 | List Live từ `GET …/road-routes/search` · rows Code/Name · meta RouteKind/RoadClass | **cấm** mock SSOT |
| G2 | Search single box · server `search` · reload GET | **cấm** multi-field ERP filter bar |
| G3 | Pager `page`/`pageSize` khi API hỗ trợ | optional list paged |
| G4 | Empty state copy (LOOKUP/feature catalog) · error toast + retry | **cấm** alert |
| G5 | Row tap → detail RO optional · back list | PH-05 · PH-10 |
| G6 | Labels `useFormOptions` / LOOKUP · **cấm** hardcode VN | hub + list title |
| G7 | Phone ≤430 · **cấm** DES-GRID / LinErpListFilterBar / Excel | N/A desktop |
| G8 | RO only P1 · **cấm** invent write / PhNetController | D4 · D9 |

## 5. Form AC / Filter bar

**Form AC:** **N/A** — không master write / Modal Kind B.  
**Filter bar:** **N/A** — phone · single search · **cấm** LinErpListFilterBar.

## 6. API / bind (ids)

| Mode | API |
|------|-----|
| Search/list | `GET mobile-bff/api/v1/integration/road-routes/search?search&page&pageSize` |
| List paged (opt) | `GET …/integration/road-routes` |
| Detail RO | `GET …/integration/road-routes/{id}` |
| Auth | session · Navigate `/dang-nhap?next=…` · optional `GET auth/profile` |
| Write | **cấm** POST/PUT/DELETE P1 |
| BFF base | HARD `mobileApiBase()` · **cấm** web-bff |

real-data §A+§B: **PASS** (reuse analy · hash skip · **cấm** re-scan demo).

## 7. Leave / Out of scope

| Leave | Owner / peer |
|-------|----------------|
| Nút works/map/hotline/plan/… placeholders | **cấm** trong task · peers |
| `/hoat-dong` PH-net row | **no-op** · không có · **cấm** thêm |
| invent `PhNetController` / PhNet* domain | **cấm** |
| Web BFF as client base | **cấm** |
| ERP.* / Domains/Master · Kind B filter · Excel | **cấm** / N/A |
| POST/PUT/DELETE road-routes P1 | **cấm** · RO only |
| demo HTML / mock SSOT · re-scan demo | **cấm** (hash skip) |
| iOS/Android native · `/agent-qldb-workflow-mobile` | **cấm** |
| Map engine / `/ban-do` deep | cite only · peer |
| GPS bắt trên list/hub | **cấm** |
| GAP-PH-DOMAIN-MAP | SA thêm DOMAIN-MAP row Integration |
| GAP-PH-ROUTE-ALIAS | Design/Dev: alias std → product |

## 8. Persona

| Zone | Actor |
|------|--------|
| PH-HUB / PH-PUBLIC | Khách công khai (Cục) — hub mở; list gated |
| PH-* list/detail | Cán bộ / người dùng đã đăng nhập — tra cứu mạng lưới RO |

Auth: list/detail cần session · guest → login `next=` · public hub/hotline không đổi gate PH-net.

## 9. Open questions

| id | Issue | Status |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-net` | **open** → SA · Integration `road-route` · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/mang-luoi` vs alias `/web-rmms-ph-net` | **open** → Design/Dev alias hoặc mount song song |
| NOTE-HOAT-DONG | `/hoat-dong` không có nút | **accepted** no-op |
| NOTE-SCOPE | packet `new_page`+Asset | **bác** · `edit_page` Mobile |

## 10. Handoff Design

| Need | |
|------|--|
| Prototype phone 430 · zones PH-00…PH-10 · PH-HUB · PH-AUTH · PH-PUBLIC | |
| Hub row wire visual · list search+rows · empty/error · detail RO | |
| control-map chốt từ controlHint · **cấm** DES-GRID · **cấm** filter Kind B | |
| reviewUrl + alias note GAP-PH-ROUTE-ALIAS | |
| autoApprove=ON · chain SA sau Design PASS | |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` · `rulesVersion=2026.09.25.2` · `writtenAt=2026-11-14T04:13:00.000Z` · `taskId=task_2e31a3e7` · `changeScope=edit_page`
