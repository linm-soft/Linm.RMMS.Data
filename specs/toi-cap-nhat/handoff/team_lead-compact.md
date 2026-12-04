# Handoff compact — team_lead

schemaVersion: 1
feature: toi-cap-nhat
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T17:50:00.000Z
taskId: task_7e8c6c15
autoApprove: ON
e2eQa: ON
route_confirm: route_a
changeScope: new_page

## Decisions
- changeScope: new_page (sheet ME-INFO · **cấm** typed CRUD / ERP.*)
- route_a: toi `#meInfo` → push ME-INFO `#infoSheet` · back toi · dirty leave · tabs none
- formPattern: 3 TextField (fullName*/phone/email) + dual PUT · dirty leave confirm
- arch: reuse BFF GET/PUT auth/profile + PUT integration/users/me/profile (404 OK) · Step 4b skip · T-BE n/a · T-BFF reuse
- peer: me-profile — **không** overwrite
- kit_missing_confirm: implement_kit · LinmTextField · LinmPrimaryButton · confirm · LinmToast · **không** T-KIT-*
- leave copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi
- mfeStdUrl: — (**cấm**) · demo=N/A
- OUT: invent cap-nhat · users/{id} · password · sessions · avatar · export/filter/map · ERP.*
- open questions: none

## Tasks (ids)
| id | layer | deps | status |
|----|-------|------|--------|
| T-TCN-IOS-01 | ios | route_a | pending |
| T-TCN-IOS-02 | ios | IOS-01 | pending |
| T-TCN-IOS-03 | ios | IOS-01 | pending |
| T-TCN-AND-01 | android | route_a | pending |
| T-TCN-AND-02 | android | AND-01 | pending |
| T-TCN-AND-03 | android | AND-01 | pending |
| T-BE-API / T-BE-MIG | be | — | n/a |
| T-BFF-01 | bff | — | reuse |
| T-TCN-QA-01 | qa | Dev dual | pending |

## Screens / zones (ids only)
- S-TCN-01 · ME-INFO · DES-MOB-INFO · #infoSheet
- filter=none · export=none · GPS=N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html

## API (ids)
- GET auth/profile → hydrate
- PUT auth/profile { fullName, phoneNumber, email } · hard fail
- PUT integration/users/me/profile { fullName, phone, email } · 404 OK
- AC: NAV-01 · GET-01 · VAL-01/02 · PUT-01/02/03 · LEAVE-01/02 · PEER-01 · OFF-01 · KIT-01

## Dev next
- serial: /agent-dev-ios (IOS-01..03) → /agent-dev-android (AND-01..03)
- implement: implement/ios.md · implement/android.md
- e2eQa: queued /agent-qa-mobile · T-TCN-QA-01 · **cấm** e2e ở TL/Dev trừ QA

## UNCLEAR
- none

## Full paths
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/task/toi-cap-nhat.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/STATUS.md
