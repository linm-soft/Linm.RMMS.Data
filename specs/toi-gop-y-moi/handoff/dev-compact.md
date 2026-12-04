# Handoff compact — dev

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:10:00.000Z
taskId: task_d342a3ca
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
changeScope: new_page
analyHash: sha256:tgym-control-20261119a
bffContentHash: sha256:tgym-bff-20261119a

## Decisions
- thisAction: Sheet FEEDBACK-FORM · validate → commit app-feedback → POST feedbacks → marks soft → toast → detail/:id
- formPattern: TextField+TextArea+ImageUpload+pin · primary POST · leave confirm local · **cấm** typed CRUD
- peer: `FeedbackView`/`FeedbackScreen` P1 **không** overwrite · CTA/deep-link `/toi/gop-y/moi` → ToiGopYMoi*
- route: parent `toi-gop-y` · back dirty leave DES · success replace detail
- mfeStdUrl: — (**cấm**)
- API: files init/PUT/commit `{entityType:app-feedback}` · POST integration/feedbacks · POST incident/image-marks soft
- Step 4b SKIP · T-BE n/a · **cấm** ERP.*
- build: iOS xcodegen+xcodebuild Pro Max + iPad M5 **PASS** · Android assembleDebug **PASS** · BFF **PASS**
- next: `/agent-qa-mobile` · e2eQa ON queued · **cấm** e2e ở Dev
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

## Screens / zones (ids only)
- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM · #feedbackForm
- screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal
- filter=none · export=none · Leave dirty confirm
- reviewUrlIos/Android=prototype · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 files/init·PUT·commit app-feedback
- API-02 POST integration/feedbacks
- API-03 POST incident/image-marks soft
- **T-IOS-TGYM** done · **T-AND-TGYM** done · T-BE=n/a · T-KIT=n/a
- **T-QA-TGYM-01** queued

## Debt
- DEP-LIST / DEP-DETAIL sibling nav only
- Peer P1 Me sheet still in repo (unused from moi route)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/task/toi-gop-y-moi.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md
