# Handoff compact — dev

schemaVersion: 1
feature: toi-gop-y-detail
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:55:00.000Z
taskId: task_e4035d62
autoApprove: ON
e2eQa: ON (queued QA only)
contentHash: sha256:tgyd-dev-20261119a
contentHashPrior: sha256:tgyd-tl-20261119a · sha256:tgyd-sa-20261119a · sha256:tgyd-bff-20261119a

## Decisions
- changeScope: new_page · FEEDBACK-DETAIL dual native · **cấm** typed CRUD / mfeStdUrl / ERP.*
- formPattern: read sheet + admin confirm/reply · pin RO · reply 0–10
- thisAction: GET by id + admin POST status · back → toi-gop-y
- mfe / be: native · same BFF catch-all · T-BE n/a · Step 4b skip
- adminGate: linm-soft|linm-admin · non-admin RO
- offline: require-net · toastFail · **cấm** fake 200
- peer: FeedbackDetail* snapshot kept unrouted · P1 Feedback* untouched
- nav: `/toi/gop-y/:id` · iOS `ToiGopYDetail` · Android `toi_gop_y_detail`
- VERIFY: iOS xcodegen+xcodebuild iPhone 17 Pro Max PASS · Android assembleDebug PASS · BFF dotnet build PASS
- next: `/agent-qa*` · e2e-qa-mobile · **cấm** Dev e2e

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết góp ý | TopBar | done |
| screenName / body / images | read | Text / Image+pin RO | GET |
| sender / submittedAt / status | meta | Text / Badge | GET |
| ticket* / timeline / reply* | blocks | Text / gallery | GET |
| btnCopy / reject / next | admin | Button | gate |
| confirmForm / replyForm | admin | fields + upload | POST |
| toastOk / toastFail | feedback | Toast | no alert |

## Screens / zones (ids only)
- S-TGYD-01 · DES-MOB-TGYD · FEEDBACK-DETAIL
- mfeStdUrl=cấm · peerStdUrl=—
- reviewUrlIos/Android= prototype paths (design)

## API / tasks (ids only)
- GET integration/feedbacks/{id}
- POST integration/feedbacks/{id}/status
- GET files/{id}/object · GET incident/image-marks?photoId=
- POST files/commit (reply · entityType app-feedback)
- T-IOS-TGYD done · T-AND-TGYD done · T-BE n/a · T-QA-TGYD-01 queued

## Debt
- nextTicketId soft (BE omit) → fallback code
- URL-MAP doc GAP soft (live CLOSED)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-detail/STATUS.md
