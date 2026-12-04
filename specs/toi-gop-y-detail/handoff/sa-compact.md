# Handoff compact — sa

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:33:00.000Z
taskId: task_27ae32a4
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:tgyd-sa-20261119a
contentHashPrior: sha256:tgyd-hint-20261119a · sha256:tgyd-real-20261119a · sha256:tgyd-bff-20261119a

## Decisions
- changeScope: new_page (sheet detail · GET by id · admin status/reply · **cấm** typed CRUD)
- formPattern: read sheet + admin confirm/reply in-page · pin RO · reply minFiles=0 max 10
- thisAction: FEEDBACK-DETAIL only · back → toi-gop-y · **không** gộp list/moi
- mfe / be: native · same BFF catch-all · GET/POST `integration/feedbacks/{id}` · files · marks · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent FeedbackController
- adminGate: Linm Soft only · non-admin RO
- offline: require network load+status · **cấm** fake 200 · no offline CRUD write
- GPS: N/A · pin RO from marks GET
- peer: `feedback` P1 — **không** overwrite
- Step 4b: skip · schema live
- OUT: filter · export · PUT/DELETE · invent feedback paths · nhan-dan/gop-ys
- open questions: none · URL-MAP id/status = soft doc GAP (live CLOSED)
- solution_confirm: approve (autoApprove)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết góp ý | TopBar | detailTitle |
| screenName / body | Màn hình / Nội dung | Text read | GET · — |
| images | Hình ảnh đính kèm | Image+pin | hide empty · pin RO |
| sender / submittedAt / status | meta + badge | Text / Badge | ICT |
| ticket* / timeline | Ticket | Text / timeline | nếu ticketId |
| reply* | Phản hồi | Text / Image | GET |
| btnCopy / reject / next | Copy / Loại bỏ / action | Button | admin |
| confirmForm / replyForm | ticket + reply | fields + upload | POST status |
| filter / export / PUT / DELETE | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-TGYD · FEEDBACK-DETAIL · data-phone-frame=430
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- filter=none · export=none

## API / tasks (ids only)
- GET integration/feedbacks/{id}
- POST integration/feedbacks/{id}/status {status, ticket*, replyBody, replyMediaIds}
- POST files/commit · GET files/{id}/object · GET incident/image-marks?photoId=
- OUT: list/create · PUT/DELETE · nhan-dan/gop-ys · invent api/v1/feedback
- siblings: toi-gop-y · toi-gop-y-moi
- next: /agent-team-lead · then /agent-dev-ios + /agent-dev-android · QA queued
- T-*: (TL next)
- AC: AC-TGYD-01…24 dual

## real-data
- §A/B: yes · §D map: none (pin RO) · §E: load/admin-status/reply/nav
- offline/GPS: require-net · GPS N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/design-compact.md
- po compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/po-compact.md
- data_analy compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/STATUS.md
