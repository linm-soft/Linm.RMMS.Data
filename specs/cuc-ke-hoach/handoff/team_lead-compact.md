# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-ke-hoach
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T06:20:00.000Z
taskId: task_2ef210bb
contentHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0
priorHash: sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0

## Decisions
- changeScope: new_page (native · URL-MAP `/cuc/ke-hoach` · api —)
- formPattern: N/A (hub · no submit)
- ios_repo_confirm / android_repo_confirm / be_repo_confirm: confirm
- route_confirm: approve (route_a · slug `cuc-ke-hoach` · `/cuc/ke-hoach` · `#sc-cuc-ke-hoach` / `LAY-PLAN` / `PH-HUB` · data-testid=cuc-ke-hoach · content push từ cuc-dbvn rowPlan · shell-tabs shared_kit)
- scaffold_new: N/A · T-KIT n/a (reuse) · T-BE n/a (Step 4b N/A · BFF none)
- mfe / be: native dual · **cấm ERP.*** · **cấm mfeStdUrl**
- thisAction: hub only · planInfo → thong-tin · 12 kid placeholder no-op · cấm invent kid BY-URL / work-orders bind hub
- live: iOS/Android CucKeHoach **MISSING** · parent rowPlan toast **DELTA** (wire push) · deep link hub **MISSING**
- design_confirm / solution_confirm: approve (prior)
- autoApprove: ON · next Dev dual
- twin: hoat-dong-ke-hoach = pending_confirm (cấm auto start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal ≥16 |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| rowPlanInfo | Thông tin chung | HubRow | → cuc-ke-hoach-thong-tin · info |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 · zone1 open |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |
| focus | query | — | open zone + scroll kid |

## Screens / zones (ids only)
- DES-MOB-CUC-KE-HOACH `#sc-cuc-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=cuc-ke-hoach`
- DES-MOB-CKH-PLAN-INFO · DES-MOB-CKH-ZONES · DES-MOB-CKH-KIDS
- tabs: none · toolbar: none · shell-tabs shared_kit
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/ios/index.html#sc-cuc-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/prototype/android/index.html#sc-cuc-ke-hoach
- peerStdUrl=— · real_view_parity=v1

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- T-IOS-CUC-KE-HOACH · path=`Presentation/Features/CucKeHoach/*` · /agent-dev-ios · deps=SA·route_a
- T-AND-CUC-KE-HOACH · path=`presentation/feature/cuckehoach/*` · /agent-dev-android · deps=SA·route_a
- T-BE n/a · T-KIT n/a · T-QA-CUC-KE-HOACH pending (queued QA)
- Gates: tz_na · xco_na · share_na · offline hub open · no queue
- twin: hoat-dong-ke-hoach pending_confirm · kids no enqueue
- sibling cite: cuc-ke-hoach-thong-tin (shipped · nav only)
- next: /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/task/cuc-ke-hoach.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/design.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/ui/html-to-native-map.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach/STATUS.md
