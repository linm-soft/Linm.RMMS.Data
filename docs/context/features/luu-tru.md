# Lưu trữ — Feature Context (native · web `/luu-tru`)

> **Slug:** `luu-tru` · **Module:** OfflineQueue · **Phase:** web-mobile-to-native  
> **Status:** CTX analy · **sourceKind:** MFE `OfflineQueuePage` · BY-URL `/luu-tru`  
> **Kind:** **list** — hàng đợi mất sóng · local-first + replay check-in  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsOffline/OfflineQueuePage.tsx` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md`  
> **Demo:** N/A (web page live = zone SSOT) · zone `DES-MOB-PAT-OFFLINE` · `#sc-patrol-offline` peer  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · Patrol + Integration · **cấm ERP.*** · **cấm** invent GET queue  
> **Peer:** `patrol-offline` (P1 native) · `web-rmms-offline` (web done) — **không** overwrite peer owner artifacts; queue slug = `luu-tru`

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Dữ liệu lưu trữ**: list hàng cục bộ · segment Điểm tuần / Sự cố · Đồng bộ = replay POST check-ins thật |
| Persona | Tuần đường · hiện trường · mất sóng |
| App hiện có | Web MFE `/luu-tru` (+ alias `/offline`) · native store `OfflineQueueStore` · peer `patrol-offline` |
| DoD | Dual SwiftUI + Compose · kit TopBar/Segment/Banner/Card/Empty/Toast · sync clear **chỉ** khi 2xx · EmptyChrome khi 0 |
| Align | Native only · **cấm** `mfeStdUrl` · **cấm** WebView MFE |
| API | local list · `POST patrol/sessions/{id}/check-ins` · optional `POST integration/sync/offline-batch` |

## 2. Design / UI (`DES-MOB-PAT-OFFLINE` · peer `#sc-patrol-offline`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| NAV back | Trang Chủ | pop home / me |
| NAV title | Dữ liệu lưu trữ | `offline.title` · home tile «Lưu trữ» |
| NAV trailing | Đồng bộ | replay · disabled khi syncing / guest |
| SEG | Điểm tuần mất sóng · Sự cố mất sóng | local filter `kind` |
| BANNER | Có mạng… / Tín hiệu yếu… | + pending count |
| CARD | title · location · content? · timestamp · «Chờ gửi» | display; payload hidden |
| empty | Không có dữ liệu chờ gửi | EmptyChrome |
| guestGate | Đăng nhập để đồng bộ… | guest only |
| toast | ok / partial / fail / offline / empty / incidentOnly | kit Toast · **cấm** alert |

**Toolbar / export (packKind=list):** trailing **Đồng bộ** only · **không** Export / FilterBar Kind B / grid columns.

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Host | Note |
|--------|--------------------|------|------|
| — | — | local `offlineQueueStore` | list / badge · **cấm** GET queue |
| POST | `patrol/sessions/{sessionId}/check-ins` | Patrol `CreateCheckIn` | primary apply · perm `patrol.sessions.update` |
| POST | `integration/sync/offline-batch` | Integration SyncJob | optional receipt **sau** OK count |
| POST | `incident/incidents` | Incident | P2 only · P1 filter keep |

Body check-in: `PlanPointLabel` · `Route` · `Lat` · `Lng` · `AccuracyM` · `DistanceToPlanM` · `MatchOk` · `Content?` · `PhotoLocalIds?`.

## 4. Action tree

Xem `specs/_data-analy/luu-tru-action-tree.md`. Entry: home tile · me `#meOffline` · patrol quick «Lưu trữ». Writer: check-in enqueue sibling.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-MOB-LT-PEER-01 | Reuse `patrol-offline` / web OfflineQueue chrome+API · **cấm** fork DTO |
| GAP-MOB-LT-SYNC-01 | Replay check-in · clear chỉ 2xx · incident P1 không xóa |
| GAP-MOB-LT-PAYLOAD-01 | Enqueue phải persist `sessionId` + wire body (parity peer delta) |
| GAP-MOB-LT-CRUD-01 | **cấm** typed CRUD new_page · **cấm** invent queue GET |
| GAP-MOB-LT-EXPORT-01 | list pack · **không** export toolbar |

## 6. Cấm

- ERP.WebService / Domains/Master · invent `PatrolOfflineController` / `GET …/queue`
- `mfeStdUrl` · WebView HTML · `yarn start:std` / e2e ở role analy
- Clear-all sau offline-batch không verify DB · fake 200 / demo seed
- Gộp sibling check-in / incident create vào slug `luu-tru`
- Overwrite peer `patrol-offline-*` / `web-rmms-offline` artifacts

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T12:27:58.896Z` |
