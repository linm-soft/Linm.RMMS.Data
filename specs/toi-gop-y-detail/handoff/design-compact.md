# Handoff compact — design

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:40:00.000Z
taskId: task_5f18daf9
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tgyd-hint-20261119a · sha256:tgyd-real-20261119a

## Decisions
- changeScope: new_page (sheet detail · GET by id · admin status/reply · **cấm** typed CRUD)
- formPattern: read sheet + admin confirm/reply in-page · pin RO · reply minFiles=0 max 10
- thisAction: FEEDBACK-DETAIL only · back → toi-gop-y · **không** gộp list/moi
- parent: `toi-gop-y` · peer `feedback` P1 — **không** overwrite
- kit_missing_confirm: N/A · LinmTopBar · LinmBadge · LinmPrimaryButton · ghost · image+pin · TextField/TextArea · LinmImageUpload · LinmToast
- mfe / be: native · GET/POST integration/feedbacks/{id} · files · marks · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- adminGate: Linm Soft only · non-admin RO
- OUT: filter · export · search · PUT/DELETE · invent feedback paths
- open questions: none · URL-MAP id/status = doc GAP (SA)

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
- DES-MOB-TGYD · FEEDBACK-DETAIL · data-phone-frame=430 · data-zone=FEEDBACK-DETAIL
- filter=none · export=none · tabs=none · Leave N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- query: ?fail=1 · ?offline=1 · ?admin=0 · ?admin=1&status=pending|confirmed|doing

## API / tasks (ids only)
- GET integration/feedbacks/{id}
- POST integration/feedbacks/{id}/status {status, ticket*, replyBody, replyMediaIds}
- POST files/commit · GET files/{id}/object · GET incident/image-marks?photoId=
- OUT: list/create · PUT/DELETE · nhan-dan/gop-ys · invent api/v1/feedback
- siblings: toi-gop-y · toi-gop-y-moi
- real-data §A/§B: PASS · map: none (pin RO)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-detail-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/STATUS.md
