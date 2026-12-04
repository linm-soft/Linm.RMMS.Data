# Handoff compact — sa

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T19:40:00.000Z
taskId: task_65e661db
autoApprove: ON
e2eQa: ON
solution_confirm: approve
changeScope: new_page
contentHashPrior: sha256:tgym-control-20261119a
bffContentHash: sha256:tgym-bff-20261119a

## Decisions
- Sheet FEEDBACK-FORM · screen+body required · ảnh 0–10 · pin soft · **cấm** typed CRUD
- same BFF catch-all · FileService + proxy · **không** FeedbackController BFF · **cấm** ERP.* · **cấm** mfeStdUrl
- Write seq: validate → init/PUT/commit `app-feedback` → POST `integration/feedbacks` → marks soft → toast → detail/:id
- Offline submit OUT · draft in-memory only · GPS/map OUT · auth Bearer
- Peer `feedback` P1 **không** overwrite · siblings list/detail OUT this slug
- Step 4b **không** SA · schema live
- open questions: none

## Screens / zones (ids only)
- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM
- screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit {uploadId, entityType:app-feedback}
- POST integration/feedbacks {screenName, body, mediaIds}
- POST incident/image-marks {photoId, replaceKind:Pin, marks[]} soft
- OUT: list/status/PUT/DELETE · invent feedback · nhan-dan/gop-ys · require image · ERP.*
- T-*: MOB-TGYM-SCR/VAL/FILE/POST/PIN/NAV/PEER · DEP-LIST · DEP-DETAIL
- next: /agent-team-lead-mobile · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md
