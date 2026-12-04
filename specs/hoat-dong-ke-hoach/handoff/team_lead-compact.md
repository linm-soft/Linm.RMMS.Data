# Handoff compact — team_lead

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T06:55:00.000Z
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
taskId: task_17f2e0a6

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- route_confirm: approve (autoApprove=ON · route_a)
- ios/android/be_repo_confirm: confirm · scaffold_new N/A · T-KIT n/a · T-BE-* n/a
- mfe / be: native dual · BY-URL `/hoat-dong/ke-hoach` · api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- open questions: none
- twin: cuc-ke-hoach = done · cite share PlanHubPage · cấm overwrite CucKeHoach
- sibling: hoat-dong-ke-hoach-thong-tin = pending_confirm (cấm auto start)
- parent wire: HoatDong rowPlan toastSibling → Dev đổi push `/hoat-dong/ke-hoach`
- cấm invent kid BY-URL · work-orders bind hub · toolbar-export · T-BE khi N/A

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Kế hoạch bảo trì | Text | LOOKUP planTitle · cal ≥16 |
| navBack | Quay lại | BackButton | → hoat-dong |
| rowPlanInfo | Thông tin chung | HubRow | → hoat-dong-ke-hoach-thong-tin · info |
| zone1..4 | Khu QLĐB 1..4 | Accordion | LOOKUP planZone1..4 · zone1 open |
| kidRoutine/Periodic/Emergency | BD TX / SC ĐK / SC ĐX | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | Text | caption 13 |
| focus | query | — | open zone + scroll kid |

## Screens / zones (ids only)
- DES-MOB-HDKH `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=hoat-dong-ke-hoach`
- DES-MOB-HDKH-PLAN-INFO · DES-MOB-HDKH-ZONES · DES-MOB-HDKH-KIDS
- tabs: none · toolbar: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach

## API / tasks (ids only)
- BFF: none · T-BE-API/MIG: n/a · FormMode↔API: N/A
- T-IOS-HOAT-DONG-KE-HOACH · T-AND-HOAT-DONG-KE-HOACH · T-QA-HOAT-DONG-KE-HOACH
- live gap: feature MISSING dual · parent rowPlan DELTA toast→push · deep link MISSING
- next: /agent-dev-ios + /agent-dev-android (roleOnly riêng) · rồi /agent-qa-mobile
- enqueue sibling: hoat-dong-ke-hoach-thong-tin pending_confirm only

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/task/hoat-dong-ke-hoach.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
