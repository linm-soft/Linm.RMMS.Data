# Tuần kiểm (native hub) — Feature Context

> **Slug:** `tuan-kiem` · **BY-URL kind:** `hub` · **Route:** `/tuan-kiem`  
> **Web SSOT:** `InspectHubPage.tsx` · zones `inspect-hero` / `btn-open-inspect` / `inspect-*` · `data-des-id=TK-00`  
> **Peer cite:** `tuan-duong` (field hub tuần đường) · Activity `cuc-tuan-tuan-kiem` — **cấm** overwrite  
> **Chain cite:** `tuan-kiem-context.md` (sự cố · sổ · báo cáo) — **không** gộp pack vào hub  
> **BE:** `Linm.RMMS.WebService` · domain **Patrol** · **cấm ERP.***  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/patrol/*` (proxy)  
> **Demo:** N/A (STATUS)

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Hub ca tuần kiểm hiện trường · hero đợt live · mở/thêm ca · tuyến được giao · lưới Việc tuần kiểm · đợt đang kiểm / đã kết thúc hôm nay |
| Persona | NV tuần kiểm · staff QL_HAT (ended audience=staff) |
| Entry | Shell / home · `tuan-duong` menuMode redirect · alias `/field/tuan-kiem` |
| packKind | `hub` |
| changeScope | `new_page` (native greenfield · **cấm** typed CRUD FilterBar/export trên hub) |

## 2. API (hub this slug)

| Method | `{BffPrefix}` path | Role on hub |
|--------|-------------------|-------------|
| GET | `patrol/sessions?patrolType=Tuần kiểm&status=Đang tuần&audience=self` | active list + hero |
| GET | `patrol/sessions?patrolType=Tuần kiểm&status=…done…&audience=self\|staff&fromDate&toDate` | ended hôm nay |
| GET | `patrol/sessions/start-options?patrolType=Tuần kiểm` | tuyến được giao / ca gần đây |
| — | nav only | Mở/Thêm ca → `tuan-kiem-mo-dot` · **không** POST trên hub |

**OUT hub:** POST sessions · PUT ket-ca · POST check-in · findings CRUD · book-sign — siblings BY-URL.

## 3. Sibling (enqueue · không gộp)

`tuan-kiem-mo-dot` · `tuan-kiem-detail` · `tuan-kiem-diem-tuan` · `tuan-kiem-ket-ca` · `tuan-kiem-nhom` · `tuan-kiem-viec` · `tuan-kiem-so` · `tuan-kiem-so-line` · `tan-suat` · Activity peers `cuc-tuan-tuan-kiem*` / `hoat-dong-tuan-tuan-kiem*` · chain `van-de` / `phat-hien*` (từ group/duty — **không** owner hub).

## 4. Cấm

- Invent `api/v1/tuan-kiem` · ERP.* · mfeStdUrl · typed CRUD list trên hub  
- Overwrite peer `tuan-duong` / Activity inspect list  
- Ship hero/KPI fake · bind check-inCount làm KPI chính (GAP-TK-CTX-05 — ưu tiên ẩn / không nhấn; live web vẫn có meta — Design dual)

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T23:50:23.917Z` |
