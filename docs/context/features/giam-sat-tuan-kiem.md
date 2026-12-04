# Feature context — giam-sat-tuan-kiem

> **Slug:** `giam-sat-tuan-kiem` · **Wave:** Mobile native — Giám sát tuần kiểm (child list · inspect type)  
> **Status:** data_analy done · next `/agent-po-mobile` · **packKind:** `list` · **changeScope:** `new_page`  
> **Demo:** **N/A** · zones web SUP-01…10 · **cấm** demo HTML / mock SSOT  
> **Native:** iOS `Linm.RMMS.Mobile.iOS` + Android `Linm.RMMS.Mobile.Android` · **cấm** mfeStdUrl / WebView  
> **BE:** `Linm.RMMS.WebService` + Mobile.Bff · DOMAIN-MAP **Patrol** · `GET patrol/check-ins?patrolType=Tuần kiểm` · **cấm ERP.*** / Domains/Master  
> **BY-URL:** `/giam-sat/tuan-kiem` → `SuperviseInspectPage` · **≠** root `giam-sat` · **≠** `giam-sat-tuan-duong` · **≠** hub `tuan-kiem` · **≠** journal `giam-sat-tk-gs-td`  
> **Peers:** `giam-sat` · `giam-sat-tuan-duong` · `giam-sat-ban-do` · `giam-sat-detail` · home tile `superviseInspect`

## 1. Mục tiêu

Màn **Giám sát tuần kiểm** native dual: list check-in rich-card Live từ `GET patrol/check-ins` **với** `patrolType=Tuần kiểm` (±search/route/from/to/group) · filterScope `supervise-inspect` · summary Khu/VP/Phòng · filter sheet live · segment Danh sách/Bản đồ → sibling map · card → detail. Persona = hạt trưởng giám sát / quản lý ca. **Không** POST check-in trên slug.

## 2. Màn SUP (ids)

| Id | Route / zone | Việc |
|----|--------------|------|
| SUP-01 | `/giam-sat/tuan-kiem` | Title «Giám sát tuần kiểm» · `supervise.title.inspect` · navBack · navFilter |
| SUP-02 | filter sheet · `DES-MOB-SUP-FILTER` · scope `supervise-inspect` | search · route · from/to · Apply/Today/Clear · live · chip khi applied |
| SUP-03 | segment list | Danh sách điểm tuần · **on** |
| SUP-04 | rich-card rows | User · Khu/VP/Phòng · planned/actual · weather/issue/handling · content · checkInAt · thumb · load-more |
| SUP-07 | empty / error | live empty · error + Retry · **cấm** fake cards |
| SUP-08 | segment map | Bản đồ → push `/giam-sat/ban-do` · reset seg list |
| SUP-09 / SUP-10 | summary | Khu · Văn phòng · Phòng + group drill `?group=` |
| — | guest | Empty + CTA Đăng nhập → `/dang-nhap` |

**Out:** POST check-ins · invent API · ERP.* · export toolbar · embed map · primary `attendance-logs` · typed CRUD · omit `patrolType` · gộp root/road/hub/journal vào slug.

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Analy | `specs/_data-analy/giam-sat-tuan-kiem-control-hint.md` · `*-real-data.md` · `*-bff-endpoints.md` · `*-action-tree.md` |
| BY-URL / URL-MAP | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `/giam-sat/tuan-kiem` |
| Web | `SuperviseSplitPage.tsx` (`SuperviseInspectPage`) → `SuperviseListPage` · `PATROL_TYPE_INSPECT` |
| Peer CTX | `giam-sat.md` · `giam-sat-tuan-duong.md` · `web-rmms-supervise.md` |
| DOMAIN-MAP | Patrol |

## 4. API Live (reuse — cấm invent)

| Surface | Prefix / path |
|---------|----------------|
| Mobile BFF | `mobile-bff/api/v1` |
| List | `GET patrol/check-ins` · **required** `patrolType=Tuần kiểm` · query `search`/`route`/`from`/`to`/`group`/`page`/`pageSize` |
| Summary | response `Summary.Khu|VanPhong|Phong` · groups |
| Map / Detail | sibling routes · **không** invent trên slug list |
| Write | **OUT** P1 — POST = tuần kiểm / ca owner |

## 5. HARD rules (product)

| Rule | |
|------|--|
| Layout | Dual native chrome · 1-1 SuperviseListPage zones · title inspect |
| Entry | Home tile `superviseInspect` / Field / Cuc · deep-link `?group&from&to` |
| Labels | lookup / copy key · **cấm** hardcode VN form |
| Filter | Server query live · scope `supervise-inspect` · **cấm** toast giả · **≠** root/`supervise-road` session |
| Type lock | luôn `Tuần kiểm` |
| GPS / camera | RO trên card · **cấm** capture / POST trên list |
| Empty | live only · **cấm** demoItems / fake cards |
| BFF | ONLY Mobile.Bff proxy Patrol |
| BE | ONLY `Linm.RMMS.WebService` · **cấm ERP.*** |

## 6. Persona

| Zone | Ai |
|------|-----|
| SUP-01…10 | Hạt trưởng giám sát / quản lý ca sau login |
| Guest | Empty + CTA login |

## 7. Gaps (native)

| ID | Default |
|----|---------|
| GAP-MOB-GSTK-NAV-01 | Dual route `/giam-sat/tuan-kiem` |
| GAP-MOB-GSTK-API-01 | GET check-ins + `patrolType=Tuần kiểm` via Mobile.Bff |
| GAP-MOB-GSTK-FLT-01 | Live filter · scope `supervise-inspect` |
| GAP-MOB-GSTK-MAP-01 | Seg → `giam-sat-ban-do` |
| GAP-MOB-GSTK-DTL-01 | Card → `giam-sat-detail` · enqueue pending_confirm |

## 8. Next

`/agent-po-mobile` · Design dual prototype + reviewUrl · SA confirm · Dev iOS+Android cùng BFF.

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T07:34:33.672Z` |
