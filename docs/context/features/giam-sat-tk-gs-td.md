# Feature context — giam-sat-tk-gs-td

> **Slug:** `giam-sat-tk-gs-td` · **Wave:** Mobile native — Giám sát TK/GS TD (road journal · multi-page)  
> **Status:** data_analy done · next `/agent-po-mobile` · **packKind:** `list` · **changeScope:** `new_page`  
> **Demo:** **N/A** · zones web SUP-JRN-* · **cấm** demo HTML / mock SSOT  
> **Native:** iOS `Linm.RMMS.Mobile.iOS` + Android `Linm.RMMS.Mobile.Android` · **cấm** mfeStdUrl / WebView  
> **BE:** `Linm.RMMS.WebService` + Mobile.Bff · DOMAIN-MAP **Patrol** · `GET patrol/check-ins?patrolType=Tuần đường` (pageSize 500 · multi-page · sort=asc) · receiver-sign cite web · **cấm ERP.*** / Domains/Master  
> **BY-URL:** `/giam-sat/tk-gs-td` → `SuperviseRoadJournalPage` · **≠** root `giam-sat` · **≠** `giam-sat-tuan-duong` (paged list+map) · **≠** `giam-sat-tuan-kiem` · **≠** hub `tuan-kiem` / `nhat-ky`  
> **Peers:** `giam-sat` · `giam-sat-tuan-duong` · `giam-sat-tuan-kiem` · `giam-sat-tk-gs-td-detail` · home tile (SuperviseHomeCard → tk-gs-td khi road)

## 1. Mục tiêu

Màn **journal Giám sát tuần đường** native dual: timeline/chat + card view · bulk `GET patrol/check-ins` **với** `patrolType=Tuần đường` (±from/to/group · pageSize 500 · tối đa ~3 page · sort asc) · filterScope web `supervise-road` · summary Khu/VP/Phòng · group theo nhân sự (client) · nhận xét/ký receiver trên sheet · card/bubble → `/giam-sat/tk-gs-td/:lineId`. Persona = hạt trưởng giám sát / quản lý ca. **Không** POST check-in mới · **không** segment bản đồ trên slug.

## 2. Màn SUP-JRN (ids)

| Id | Route / zone | Việc |
|----|--------------|------|
| SUP-JRN-01 | `/giam-sat/tk-gs-td` | Title «Giám sát tuần đường» · `supervise.title.road` · navBack · navFilter |
| SUP-JRN-02 | filter sheet · scope `supervise-road` | from/to · Apply/Today · **live** · **không** search/route trên web journal |
| SUP-JRN-03 | view seg | Dòng thời gian (`chat`) · Danh sách (`card`) |
| SUP-JRN-04 | group person | checkbox «Group theo nhân sự» · client sort |
| SUP-JRN-05 | chip row | from–to · optional org group name |
| SUP-JRN-06 | summary | Khu · VP · Phòng + group drill |
| SUP-JRN-07 | rows | chat bubbles / road cards · RoadCheckInFacts · ReceiverFacts · review CTA |
| SUP-JRN-08 | empty / error / cap | live empty · Retry · cap hint khi total > loaded |
| SUP-JRN-09 | sign sheet | note + pad · POST receiver-sign · clear (ADMIN) |
| — | guest | Empty + CTA Đăng nhập → `/dang-nhap` |

**Out:** invent journal-lines list primary · ERP.* · export · embed map · typed CRUD · omit `patrolType` · gộp `giam-sat-tuan-duong` list+map · gộp `nhat-ky` / hub `tuan-kiem` · invent `giam-sat-tk-gs-td` controller.

## 3. Nguồn SSOT (cite)

| Source | Path |
|--------|------|
| Analy | `specs/_data-analy/giam-sat-tk-gs-td-control-hint.md` · `*-real-data.md` · `*-bff-endpoints.md` · `*-action-tree.md` |
| BY-URL / URL-MAP | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `/giam-sat/tk-gs-td` |
| Web | `WebRmmsSupervise/SuperviseRoadJournalPage.tsx` · `superviseCheckIns.loadRoadSuperviseCheckIns` · `checkInSign.ts` |
| Peer CTX | `giam-sat-tuan-duong.md` · `giam-sat.md` · `giam-sat-tuan-kiem.md` |
| DOMAIN-MAP | Patrol |

## 4. API Live (reuse — cấm invent)

| Surface | Prefix / path |
|---------|----------------|
| Mobile BFF | `mobile-bff/api/v1` |
| List | `GET patrol/check-ins` · **required** `patrolType=Tuần đường` · `from`/`to`/`group`/`page`/`pageSize=500`/`sort=asc` |
| Summary | response `Summary.Khu|VanPhong|Phong` |
| Sign | web `POST patrol/check-ins/receiver-sign` · `POST …/receiver-sign/clear` · **SA verify BE** (controller GET-only hiện tại → GAP) |
| Detail | sibling `/giam-sat/tk-gs-td/:lineId` · feature `giam-sat-tk-gs-td-detail` |
| Write check-in | **OUT** — POST check-in = ca / tuần đường owner |

## 5. HARD rules (product)

| Rule | |
|------|--|
| Layout | Dual native · 1-1 journal chrome · chat/card · **≠** list+map road |
| Entry | Home SuperviseHomeCard (road) · Field / Cuc · deep-link `?from&to&grouped` |
| Labels | lookup `supervise.*` · **cấm** hardcode VN form |
| Filter | from/to live · scope `supervise-road` (web share road) · **cấm** toast giả |
| Type lock | luôn `Tuần đường` · pageSize journal 500 |
| Map | **none** trên slug — ≠ `giam-sat-tuan-duong` seg map |
| Empty | live only · **cấm** demoItems / fake rows |
| BFF | ONLY Mobile.Bff proxy Patrol |
| BE | ONLY `Linm.RMMS.WebService` · **cấm ERP.*** |

## 6. Persona

| Zone | Ai |
|------|-----|
| SUP-JRN-* | Hạt trưởng giám sát / quản lý ca sau login |
| Sign clear | ADMIN package only |
| Guest | Empty + CTA login |

## 7. Gaps (native)

| ID | Default |
|----|---------|
| GAP-MOB-GSTJ-NAV-01 | Dual route `/giam-sat/tk-gs-td` |
| GAP-MOB-GSTJ-API-01 | Multi-page GET check-ins + type road · pageSize 500 |
| GAP-MOB-GSTJ-VIEW-01 | chat ↔ card · group person |
| GAP-MOB-GSTJ-SIGN-01 | receiver-sign · SA confirm BE route |
| GAP-MOB-GSTJ-DTL-01 | → `giam-sat-tk-gs-td-detail` · enqueue pending_confirm |

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T09:17:40.480Z` |
