# Handoff compact — data_analy

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:20:56.000Z
taskId: task_c032ddbd

## Decisions
- changeScope: new_page (sheet detail · GET by id · admin status/reply · **cấm** typed CRUD)
- formPattern: read sheet + admin confirm/reply forms · pin read-only · reply minFiles=0
- mfe / be: BY-URL `/toi/gop-y/:id` → FeedbackDetailPage · GET `integration/feedbacks/{id}` · POST `…/{id}/status` · files commit/object · GET `incident/image-marks` · AppFeedbacksController · **cấm ERP.***
- parent: `toi-gop-y` row · back only
- siblings: `toi-gop-y` (list) · `toi-gop-y-moi` (create) — **không** gộp
- peer: `feedback` P1 sheet — **không** overwrite
- adminGate: Linm Soft session only (web isLinmSoftSession)
- CTX: MISSING — PO tạo từ packet
- open questions: none · URL-MAP doc GAP (thiếu id/status) — không block
- filter: none · export: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết góp ý | TopBar | detailTitle |
| screenName / body | Màn hình / Nội dung | Text read | GET |
| images | Hình ảnh đính kèm | Image+pin | mediaIds · marks GET |
| sender / submittedAt / status | meta + badge | Text / Badge | GET |
| ticket* / timeline | Ticket | Text / timeline | nếu ticketId |
| reply* | Phản hồi | Text / Image | GET |
| btnCopy / reject / next | Copy / Loại bỏ / action | Button | admin |
| confirmForm / replyForm | ticket + reply | fields + upload | POST status |
| filter / export / PUT / DELETE | — | OUT | cấm invent |

## Screens / zones (ids only)
- FEEDBACK-DETAIL · data-phone-frame=430 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET integration/feedbacks/{id}
- POST integration/feedbacks/{id}/status {status, ticket*, replyBody, replyMediaIds}
- POST files/commit · GET files/{id}/object · GET incident/image-marks?photoId=
- OUT: list/create · PUT/DELETE · nhan-dan/gop-ys · invent api/v1/feedback
- siblings: toi-gop-y · toi-gop-y-moi
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none (pin read-only) · §E: load/admin-status/reply/nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y-detail.md (MISSING · PO)
