# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-dbvn
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-18T21:15:00.000Z
taskId: task_e2ef42c1
contentHash: sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54

## Decisions
- changeScope: new_page (native · URL-MAP `/cuc/dbvn` · api —)
- formPattern: N/A (hub · no submit)
- ios_repo_confirm / android_repo_confirm / be_repo_confirm: confirm
- route_confirm: approve (route_a · slug `cuc-dbvn` · `/cuc/dbvn` · `#sc-cuc-dbvn` / `LAY-HUB` · data-testid=cuc-home · content push từ cuc doorWork · shell-tabs shared_kit)
- scaffold_new: N/A · T-KIT n/a (reuse) · T-BE n/a (Step 4b N/A · BFF none)
- mfe / be: native dual · **cấm ERP.*** · **cấm mfeStdUrl**
- thisAction: hub only · 6 row siblings pending_confirm (cấm gộp GAP-MOB-ACT-01/02 · cấm auto-start GAP-MOB-ACT-06)
- live: iOS/Android CucDbvn **MISSING** · parent openDoor `/cuc/dbvn` **DELTA** (wire dest)
- design_confirm / solution_confirm: approve (prior)
- autoApprove: ON · next Dev dual
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP ≥16 |
| heroPhoto | home hero | Image | decorative · map:none |
| rowPlan | Kế hoạch bảo trì | HubRow | → cuc-ke-hoach · toast |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm… | HubRow | → cuc-tuan · toast |
| rowAccept | Nghiệm thu, thanh toán | HubRow | → cuc-nghiem-thu · toast |
| rowStorm | Phòng chống thiên tai | HubRow | → cuc-thien-tai · toast |
| rowSafety | An toàn giao thông | HubRow | → cuc-atgt · toast |
| rowReport | Báo cáo, thống kê | HubRow | → cuc-bao-cao · toast |
| viewChip | Cục đường bộ Việt Nam | Chip | optional · canPickRole |
| navBack | Quay lại | BackButton | → cuc |

## Screens / zones (ids only)
- DES-MOB-CUC-DBVN `#sc-cuc-dbvn` · `LAY-HUB` · `data-testid=cuc-home`
- DES-MOB-CUC-DBVN-HERO · DES-MOB-CUC-DBVN-ROWS · DES-MOB-CUC-DBVN-CHIP
- tabs: none (content) · shell-tabs shared_kit
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn
- peerStdUrl=— · real_view_parity=v1

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- T-IOS-CUC-DBVN · path=`Presentation/Features/CucDbvn/*` · devSlash=/agent-dev-ios · deps=SA·route_a
- T-AND-CUC-DBVN · path=`presentation/feature/cucdbvn/*` · devSlash=/agent-dev-android · deps=SA·route_a
- T-BE n/a · T-KIT n/a · T-QA-CUC-DBVN pending (queued QA)
- Gates: tz_na · xco_na · share_na · offline hub open · no queue
- siblings: cuc-ke-hoach · cuc-tuan · cuc-nghiem-thu · cuc-thien-tai · cuc-atgt · cuc-bao-cao = pending_confirm
- next: /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/task/cuc-dbvn.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/design.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/html-to-native-map.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/STATUS.md
