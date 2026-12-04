# Handoff compact — team_lead

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:00:00.000Z
taskId: task_0ada43ec
autoApprove: ON
e2eQa: ON
route_confirm: approve
changeScope: new_page
analyHash: sha256:tlt-ctrl-20261119a
bffContentHash: sha256:tlt-bff-20261119a

## Decisions
- thisAction: Sheet ME-CHAINAGE only · GET profile bind · CTA nav sibling · **không** POST
- formPattern: N/A (2 cards + primary CTA · **cấm** typed CRUD)
- route_confirm: approve · `/toi/ly-trinh` · parent `toi` `#meChainage` · back only
- ios/android_repo_confirm: confirm · dual T-IOS-TLT + T-AND-TLT
- T-BE: n/a · Step 4b SKIP · migration none · **cấm ERP.*** · **cấm** mfeStdUrl
- kit: LinmLargeTitle/TopBar · LinmCard · LinmPrimaryButton · LinmToast · **cấm** T-KIT mới
- DEP-XNT: sibling draft · không gộp · CTA → `xac-nhan-tuyen?cap-nhat=1`
- OUT: POST route-confirm · invent ly-trinh · GIS · filter · export · CRUD
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Lý trình của tôi |
| segment.line | Text | spanLine · GAP-F-TLT-01 |
| noSpan | Text empty | GAP-F-TLT-03 |
| confirmation.when | Text datetime | vi-VN |
| confirmation.meta | Text | span / manager · GAP-F-TLT-04 |
| noHistory | Text empty | — |
| updateChainage | Button primary | nav sibling · OUT POST |
| toastFail | Toast | load/offline |

## Screens / zones (ids only)
- S-TLT-01 · DES-MOB-CHAINAGE · ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- filter=none · export=none · Leave N/A
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile (enrich segments + confirmations)
- T-IOS-TLT · T-AND-TLT · T-BE n/a · T-QA-TLT-01 queued
- next: /agent-dev-ios rồi /agent-dev-android · then /agent-qa-mobile
- full task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/task/toi-ly-trinh.md

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/task/toi-ly-trinh.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/handoff/design-compact.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md
