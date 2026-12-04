# Handoff compact — dev

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:02:31.000Z
taskId: task_e2273830
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
changeScope: new_page
analyHash: sha256:tlt-ctrl-20261119a
bffContentHash: sha256:tlt-bff-20261119a

## Decisions
- formPattern: N/A (2 cards + primary CTA) · `#meChainage` · DES-MOB-CHAINAGE · ME-CHAINAGE
- thisAction: Sheet ME-CHAINAGE · GET profile bind · CTA nav sibling · **không** POST
- parent: `toi` `#meChainage` → push · back only · **không** gộp shell
- mfeStdUrl: — (**cấm**)
- mfe / be: native · GET auth/profile enrich · Step4b SKIP · T-BE n/a · **cấm ERP.***
- BY-URL: `/toi/ly-trinh` → MeAction.chainage / MeDeepLinkTarget.Chainage
- kit: LinmTopBar · LinmCard · LinmPrimaryButton · toastFail dual
- build: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- e2e ids: nav-back · current* · history* · chainageUpdate · loading · error · meChainage
- OUT: POST route-confirm · invent ly-trinh · GIS · filter · export · CRUD
- open questions: none
- next: `/agent-qa-mobile` · e2eQa ON queued · **cấm** e2e ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Lý trình của tôi | TopBar | nav-back → toi |
| segment.line | spanLine | Text | GAP-F-TLT-01 |
| noSpan | Chưa có tuyến… | Text empty | GAP-F-TLT-03 |
| confirmation.when | datetime | Text datetime | vi-VN |
| confirmation.meta | span / manager | Text | GAP-F-TLT-04 |
| noHistory | Chưa có lần xác nhận. | Text empty | — |
| updateChainage | Cập nhật lý trình | Button primary | toast sibling · OUT POST |
| toastFail | Không tải được lý trình. | Toast | load/offline |

## Screens / zones (ids only)
- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- filter=none · export=none · Leave N/A
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile (enrich segments + confirmations)
- sibling: xac-nhan-tuyen?cap-nhat=1 (DEP-XNT toast)
- **T-IOS-TLT** done · **T-AND-TLT** done · T-BE=n/a · T-KIT=n/a
- **T-QA-TLT-01** queued · deps=T-IOS-TLT,T-AND-TLT

## Debt
- DEP-XNT: CTA toast-only until sibling `xac-nhan-tuyen` ships

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/task/toi-ly-trinh.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md
