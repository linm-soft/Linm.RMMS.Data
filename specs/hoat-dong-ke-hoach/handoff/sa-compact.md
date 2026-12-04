# Handoff compact — sa

schemaVersion: 1
feature: hoat-dong-ke-hoach
packKind: hub
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T06:50:00.000Z
contentHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
priorHash: sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9
taskId: task_309fbf8c

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- solution_confirm: approve (autoApprove=ON · task_309fbf8c)
- mfe / be: native dual · BY-URL `/hoat-dong/ke-hoach` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- twin: cuc-ke-hoach = done · cite share PlanHubPage · cấm overwrite
- sibling: hoat-dong-ke-hoach-thong-tin = pending_confirm (cấm auto start)
- cấm invent kid BY-URL · work-orders bind hub · api/v1/hoat-dong/ke-hoach/* · toolbar-export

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
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android
- enqueue sibling: hoat-dong-ke-hoach-thong-tin pending_confirm only
- twin cite: cuc-ke-hoach done · share PlanHubPage
- sibling cite: hoat-dong-ke-hoach-thong-tin GET work-orders (không bind hub)

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/hoat-dong-ke-hoach-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/STATUS.md
