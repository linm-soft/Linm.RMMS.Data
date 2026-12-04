# Đợt D / Kết ca hub (native) — Feature Context

> **Slug:** `dot-tuan` · **BY-URL kind:** `hub` · **Route:** `/dot-tuan`  
> **Web SSOT:** `WaveDHubPage.tsx` · zone `data-des-id=D-00` · shell title **Kết ca**  
> **Peer cite:** `tuan-duong` (Field hub) · `web-rmms-mobile-d` (wave D web) — **cấm** overwrite  
> **Sibling cite:** `tuan-duong-ket-ca` · `kien-nghi*` · `tuan-kiem` (nav only)  
> **BE:** `Linm.RMMS.WebService` · domain **Patrol** · **cấm ERP.***  
> **BFF:** `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1/patrol/*` (proxy)  
> **Demo:** N/A (STATUS)

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Hub đợt D: resolve ca tuần đường đang tuần → CTA **Kết ca / bàn giao / tạm dừng** · lối vào **Sổ kiến nghị** · shortcut **Tuần kiểm** |
| Persona | NV tuần đường · Hạt QLĐB |
| Entry | Shell / Field · back peer `tuan-duong` (`PEER_A_HUB`) |
| packKind | `hub` |
| changeScope | `new_page` (native greenfield · **cấm** typed CRUD FilterBar/export trên hub) |

## 2. API (hub this slug)

| Method | `{BffPrefix}` path | Role on hub |
|--------|-------------------|-------------|
| GET | `patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50` | resolve ca · filter client `patrolType=Tuần đường` |

**OUT hub:** PUT kết ca / bàn giao / tạm dừng · GET/POST petitions · findings / WO — siblings BY-URL.

## 3. Sibling (enqueue · không gộp)

`tuan-duong-ket-ca` · `kien-nghi` · `kien-nghi-moi` · `kien-nghi-detail` · peer nav `tuan-kiem` · `tuan-duong` (back).

## 4. Cấm

- Invent `api/v1/dot-tuan` · ERP.* · mfeStdUrl · typed CRUD list trên hub  
- PUT/POST sessions · petitions CRUD trên slug hub  
- Overwrite peer `tuan-duong` / wave D sheet owners · Activity `cuc-*` / `hoat-dong-*`  
- Ship mock session · fake GPS · sample QL.*

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-20T03:24:00.357Z` |
