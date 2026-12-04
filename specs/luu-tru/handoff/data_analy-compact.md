# Handoff compact — data_analy

schemaVersion: 1
feature: luu-tru
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T11:51:23.000Z
taskId: task_a94bf7d8

## Decisions
- changeScope: new_page (native greenfield · web OfflineQueuePage SSOT · BY-URL `/luu-tru`)
- formPattern: phone list · segment local · **không** Kind B FilterBar/Export
- mfe / be: native only · BFF `mobile-bff/api/v1` · BE Linm.RMMS.WebService Patrol+Integration · **cấm ERP.*** · **cấm** invent GET queue
- peer: reuse `patrol-offline` / `web-rmms-offline` chrome+API · **cấm** fork DTO · **cấm** overwrite peer analy
- open questions: none (incident P2 body timing → PO/SA)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Trang Chủ | BackButton | pop home/me |
| title | Dữ liệu lưu trữ | NavTitle | offline.title |
| syncBtn | Đồng bộ | TextButton | replay 2xx-only clear |
| segCheckIn | Điểm tuần mất sóng | Segment | kind=checkIn |
| segIncident | Sự cố mất sóng | Segment | P1 keep on sync |
| offlineBanner | Có mạng / Tín hiệu yếu | Banner | + pending |
| card.* | title·location·Chờ gửi | Card+Badge | display |
| empty | Không có dữ liệu chờ gửi | EmptyChrome | |
| guestGate | Đăng nhập… | Empty+CTA | guest |
| toast.* | ok/partial/fail/offline | Toast | **cấm** alert |
| payload.* | sessionId+wire | Hidden | enqueue writer |

## Screens / zones (ids only)
- DES-MOB-PAT-OFFLINE · SEG · BANNER · CARD · empty · NAV sync
- peerStdUrl= — (cấm mfeStdUrl) · reviewUrl= (Design sau)
- route `/luu-tru` · alias `/offline` redirect peer

## API / tasks (ids only)
- list: local store · **cấm** GET queue
- POST patrol/sessions/{sessionId}/check-ins · optional POST integration/sync/offline-batch
- incident P2: POST incident/incidents · P1 filter keep
- real-data §A/B: PASS · map: none · export: none · Step 4b: N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/luu-tru-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/luu-tru-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/luu-tru-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/luu-tru-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/luu-tru.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/STATUS.md
