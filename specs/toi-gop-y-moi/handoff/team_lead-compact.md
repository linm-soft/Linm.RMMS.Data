# Handoff compact — team_lead

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T12:42:26.000Z
taskId: task_7727a579
autoApprove: ON
e2eQa: ON
route_confirm: approve
changeScope: new_page
analyHash: sha256:tgym-control-20261119a
bffContentHash: sha256:tgym-bff-20261119a

## Decisions
- thisAction: Sheet FEEDBACK-FORM only · validate → commit app-feedback → POST feedbacks → marks soft → toast → detail/:id
- formPattern: TextField+TextArea+ImageUpload+pin · primary POST · leave confirm local · **cấm** typed CRUD
- route_confirm: approve · `/toi/gop-y/moi` · parent `toi-gop-y` CTA · back dirty leave · success replace detail
- ios/android_repo_confirm: confirm · dual T-IOS-TGYM + T-AND-TGYM
- T-BE: n/a · Step 4b SKIP · migration none · **cấm ERP.*** · **cấm** mfeStdUrl
- kit: TopBar · LinmTextField · LinmTextArea · LinmImageUpload · pin · LinmPrimaryButton · Confirm · LinmToast · **cấm** T-KIT mới
- DEP-LIST / DEP-DETAIL: sibling nav · không gộp
- Peer `feedback` P1: **không** overwrite
- OUT: filter/export/ticket/GPS · require image · invent paths · list/status/PUT/DELETE
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Gửi góp ý |
| screenName | TextField | required · max 256 |
| body | TextArea | required · max 4000 |
| images | ImageUpload | optional 0–10 · app-feedback |
| pins | Tap overlay | optional · soft marks |
| btnSend | PrimaryButton | commit→create→marks |
| toastOk / pinFail | Toast | success / soft |
| leaveModal | Confirm | dirty DES · cấm UIAlert |
| filter/export/ticket | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM · #feedbackForm
- screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal
- filter=none · export=none · Leave dirty confirm
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 files/init · PUT object · files/commit {entityType:app-feedback}
- API-02 POST integration/feedbacks {screenName, body, mediaIds}
- API-03 POST incident/image-marks soft
- T-IOS-TGYM · T-AND-TGYM · T-BE n/a · T-QA-TGYM-01 queued
- next: /agent-dev-ios rồi /agent-dev-android · then /agent-qa-mobile
- full task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/toi-gop-y-moi.md

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/toi-gop-y-moi.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/route_confirm.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md
