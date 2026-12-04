# Tuần đường (native hub) — Feature Context

> **Slug:** `tuan-duong` · **BY-URL kind:** `hub` · **Route:** `/tuan-duong`  
> **Web SSOT:** `PatrolHubPage.tsx` · testid `sc-patrol-home`  
> **Peer cite:** `patrol-home` (P1 field tab) — **cấm** overwrite artifacts peer  
> **BE:** `Linm.RMMS.WebService` · domain **Patrol** · **cấm ERP.***  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/patrol/*` (proxy)  
> **Demo:** N/A (STATUS)

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Hub ca tuần đường hiện trường · hero ca live · KPI · Hôm nay (session + điểm tuần) · start-options · quick siblings |
| Persona | NV tuần đường · staff QL_HAT (staff list) |
| Entry | Shell field tab · `trang-chu` quick/tile → `/tuan-duong` |
| packKind | `hub` |

## 2. API (hub this slug)

| Method | `{BffPrefix}` path | Role on hub |
|--------|-------------------|-------------|
| GET | `patrol/sessions?audience=self` | list + active hero |
| GET | `patrol/check-ins?day=&audience=self` | nhóm Hôm nay |
| GET | `patrol/sessions/start-options` | bắt đầu ca theo tuyến |
| POST | `patrol/sessions` | `onBeginShift` từ start-options |
| GET | `patrol/sessions?audience=staff&fromDate&toDate` | staff block (không ordinary) |

**OUT hub:** PUT kết ca · POST check-in · map/GPS upload — siblings BY-URL.

## 3. Sibling (enqueue · không gộp)

`tuan-duong-mo-ca` · `tuan-duong-diem-tuan` · `tuan-duong-session-diem-tuan` · `tuan-duong-detail` · `tuan-duong-ket-ca` · `tuan-duong-lich-su` · `cham-cong` · `phan-anh` · `camera-tuan` · `ban-do-tuan` · `giam-sat` · `luu-tru` · `tuan-kiem` (redirect menuMode).

## 4. Cấm

- Invent `api/v1/tuan-duong` · ERP.* · mfeStdUrl · typed CRUD list trên hub  
- Overwrite peer `patrol-home` / Activity `cuc-tuan-tuan-duong`

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T21:07:56.823Z` |
