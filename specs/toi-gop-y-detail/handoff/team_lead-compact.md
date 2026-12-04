# Handoff compact — team_lead

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:50:00.000Z
taskId: task_09e13e9e
autoApprove: ON
e2eQa: ON
route_confirm: approve
contentHash: sha256:tgyd-tl-20261119a
contentHashPrior: sha256:tgyd-hint-20261119a · sha256:tgyd-bff-20261119a · sha256:tgyd-sa-20261119a

## Decisions
- changeScope: new_page (sheet detail · GET by id · admin status/reply · **cấm** typed CRUD)
- formPattern: read sheet + admin confirm/reply in-page · pin RO · reply minFiles=0 max 10
- thisAction: FEEDBACK-DETAIL only · back → toi-gop-y · **không** gộp list/moi
- mfe / be: native · same BFF · GET/POST `integration/feedbacks/{id}` · files · marks · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent FeedbackController
- adminGate: Linm Soft only · non-admin RO
- offline: require-net load+status · **cấm** fake 200
- GPS: N/A · pin RO
- peer: `feedback` P1 — **không** overwrite
- Step 4b: skip · T-BE n/a · schema live
- route_confirm: approve (autoApprove) · `/toi/gop-y/:id`
- OUT: filter · export · PUT/DELETE · invent paths · nhan-dan/gop-ys
- open questions: none · URL-MAP soft doc GAP (live CLOSED)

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
- S-TGYD-01 · DES-MOB-TGYD · FEEDBACK-DETAIL · data-phone-frame=430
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
- T-IOS-TGYD · T-AND-TGYD · T-BE=n/a · T-QA-TGYD-01 queued
- AC: AC-TGYD-01…24 dual
- next: /agent-dev-ios + /agent-dev-android · then QA queued

## real-data
- §A/B: yes · §D map: none (pin RO) · §E: load/admin-status/reply/nav
- offline/GPS: require-net · GPS N/A

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/task/toi-gop-y-detail.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/task/route_confirm.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/design-compact.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/STATUS.md
