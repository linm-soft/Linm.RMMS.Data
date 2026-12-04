# Handoff compact — po

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:24:14.000Z
taskId: task_76f98530

## Decisions
- changeScope: new_page (sheet detail · GET by id · admin status/reply · **cấm** typed CRUD)
- formPattern: read sheet + admin confirm/reply in-page · pin read-only · reply minFiles=0 max 10
- mfe / be: BY-URL `/toi/gop-y/:id` → FeedbackDetailPage · GET `integration/feedbacks/{id}` · POST `…/{id}/status` · files · marks · **cấm ERP.*** · **cấm** mfeStdUrl
- parent: `toi-gop-y` · back only
- siblings: `toi-gop-y` · `toi-gop-y-moi` — **không** gộp
- peer: `feedback` P1 — **không** overwrite
- adminGate: Linm Soft session only · non-admin read-only
- CTX: created `docs/context/features/toi-gop-y-detail.md`
- open questions: none · URL-MAP id/status = doc GAP (SA)
- filter: none · export: none
- DoD: dual AC-TGYD-01…24 · hash skip analy · autoApprove ON · e2eQa queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết góp ý | TopBar | detailTitle |
| screenName / body | Màn hình / Nội dung | Text read | GET · empty — |
| images | Hình ảnh đính kèm | Image+pin | hide empty · pin RO |
| sender / submittedAt / status | meta + badge | Text / Badge | ICT |
| ticket* / timeline | Ticket | Text / timeline | nếu ticketId |
| reply* | Phản hồi | Text / Image | GET |
| btnCopy / reject / next | Copy / Loại bỏ / action | Button | admin |
| confirmForm / replyForm | ticket + reply | fields + upload | POST status |
| filter / export / PUT / DELETE | — | OUT | cấm invent |

## Screens / zones (ids only)
- FEEDBACK-DETAIL · data-phone-frame=430 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none
- AC: AC-TGYD-01…24 dual

## API / tasks (ids only)
- GET integration/feedbacks/{id}
- POST integration/feedbacks/{id}/status {status, ticket*, replyBody, replyMediaIds}
- POST files/commit · GET files/{id}/object · GET incident/image-marks?photoId=
- OUT: list/create · PUT/DELETE · nhan-dan/gop-ys · invent api/v1/feedback
- siblings: toi-gop-y · toi-gop-y-moi
- T-*: (TL next)

## real-data
- §A/B: yes · §D map: none (pin RO) · §E: load/admin-status/reply/nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y-detail.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/data_analy-compact.md
