# Feature context — giam-sat

> **Slug:** `giam-sat` · **Wave:** Mobile native — Giám sát tuần đường (list)  
> **Status:** po confirmed · next `/agent-design-mobile` · **packKind:** `list` · **changeScope:** `new_page`  
> **Demo:** **N/A** · zones web `SUP-01…10` · `#sc-giam-sat` · **cấm** demo HTML / mock SSOT  
> **Native:** iOS `Linm.RMMS.Mobile.iOS` + Android `Linm.RMMS.Mobile.Android` · **cấm** mfeStdUrl / WebView  
> **BE:** `Linm.RMMS.WebService` + Mobile.Bff · DOMAIN-MAP **Patrol** · `GET patrol/check-ins` · **cấm ERP.*** / Domains/Master  
> **BY-URL:** `/giam-sat` → `SuperviseListPage` · **≠** legacy `supervise` (`attendance-logs`)  
> **Peers:** `giam-sat-ban-do` · `giam-sat-detail` · `giam-sat-tai-san` · cite home tiles · peer CTX `web-rmms-supervise.md`

## 1. Mục tiêu

Màn **Giám sát tuần đường** native dual: list check-in rich-card Live từ `GET patrol/check-ins` (±search/route/from/to/group) · summary Khu/VP/Phòng · filter sheet live · segment Danh sách/Bản đồ → sibling map · card → detail. Persona = hạt trưởng giám sát / quản lý ca. **Không** POST check-in trên slug (owner = tuần đường / ca).

## 2. Màn SUP (ids)

| Id | Route / zone | Việc |
|----|--------------|------|
| SUP-01 | `/giam-sat` · `#sc-giam-sat` | Title «Giám sát tuần đường» · navBack · navFilter |
| SUP-02 | filter sheet · `DES-MOB-SUP-FILTER` | search · route · from/to · Apply/Today/Clear · live · chip khi applied |
| SUP-03 | segment list | Danh sách điểm tuần · **on** |
| SUP-04 | rich-card rows | User · Khu/VP/Phòng · planned/actual · weather/issue/handling · content · checkInAt · thumb · load-more |
| SUP-07 | empty / error | live empty · error + Retry · **cấm** fake cards |
| SUP-08 | segment map | Bản đồ → push `/giam-sat/ban-do` · reset seg list |
| SUP-09 / SUP-10 | summary | Khu · Văn phòng · Phòng + group drill `?group=` |
| — | guest | Empty + CTA Đăng nhập → `/dang-nhap` |

**Out:** POST check-ins · invent `api/v1/giam-sat` · ERP.* · export toolbar · embed map · primary `attendance-logs` · typed CRUD · gộp map/detail/hub vào list slug.

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Analy | `specs/_data-analy/giam-sat-control-hint.md` · `giam-sat-real-data.md` · `giam-sat-bff-endpoints.md` · `giam-sat-action-tree.md` |
| BY-URL / URL-MAP | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `/giam-sat` |
| Web peer | `SuperviseListPage.tsx` · CTX `web-rmms-supervise.md` (web SSOT · **≠** native primary API) |
| Legacy | `supervise.md` — attendance-logs only · **không** overwrite |
| DOMAIN-MAP | Patrol |

## 4. API Live (reuse — cấm invent)

| Surface | Prefix / path |
|---------|----------------|
| Mobile BFF | `mobile-bff/api/v1` |
| List | `GET patrol/check-ins` · query `search`/`route`/`from`/`to`/`group`/`page`/`pageSize` |
| Summary | response `Summary.Khu|VanPhong|Phong` · groups |
| Map / Detail | sibling routes · **không** invent trên slug list |
| Write | **OUT** P1 — POST = tuần đường / ca owner |

## 5. HARD rules (product)

| Rule | |
|------|--|
| Layout | Dual native chrome · 1-1 SuperviseListPage zones |
| Entry | Home / Field / Cuc deep-link `?group&from&to` · **không** tab mới |
| Labels | lookup / copy key · **cấm** hardcode VN form |
| Filter | Server query live · **cấm** toast giả |
| GPS / camera | RO trên card · **cấm** capture / POST trên list |
| Empty | live only · **cấm** demoItems / fake cards |
| BFF | ONLY Mobile.Bff proxy Patrol |
| BE | ONLY `Linm.RMMS.WebService` · **cấm ERP.*** |
| Entity | **cấm** invent `giam-sat*` API · **cấm** primary attendance-logs |

## 6. Persona

| Zone | Ai |
|------|-----|
| SUP-01…10 | Hạt trưởng giám sát / quản lý ca sau login |
| Guest | Empty + CTA login |

## 7. Gaps (native)

| ID | Default |
|----|---------|
| GAP-MOB-GS-NAV-01 | Dual route `/giam-sat` |
| GAP-MOB-GS-API-01 | GET check-ins via Mobile.Bff |
| GAP-MOB-GS-FLT-01 | Live filter sheet · cấm toast |
| GAP-MOB-GS-SUM-01 | Summary + group |
| GAP-MOB-GS-MAP-01 | Seg → `giam-sat-ban-do` |
| GAP-MOB-GS-DTL-01 | Card → `giam-sat-detail` · enqueue pending_confirm |
| GAP-MOB-GS-CTX-01 | CTX này · closed PO |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T04:06:24.785Z` |
