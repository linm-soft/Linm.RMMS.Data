# Handoff compact — dev

schemaVersion: 1
feature: hoat-dong
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T12:00:00.000Z
taskId: task_3617ebb5
autoApprove: ON
e2eQa: ON
contentHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d
priorTlHash: sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d

## Decisions
- changeScope: new_page (native hub · ActivityHome · **cấm** form/submit / asset row)
- formPattern: N/A · BFF none · Step 4b N/A · **cấm** mfeStdUrl / ERP.* / invent API
- route_a: `/hoat-dong` → `#sc-hoat-dong` · guest→login next=/cuc/dbvn · back→trang-chu
- HubRow×6 toast siblings pending_confirm · **cấm** viewChip · GAP-LAY-HUB-7 no asset row
- Gates: xcodegen PASS · xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet PASS
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitleL1/L2 | Hoạt động quản lý, / bảo trì đường bộ | Text | LOOKUP ≥16 |
| heroPhoto | home hero | ImageHero | decorative gradient · map:none |
| rowPlan…rowReport | 6 HubRow | HubRow | toast sibling |
| navBack | Quay lại | BackButton | → trang-chu |
| guestGate | (auth) | Navigate | next=/cuc/dbvn |

## Screens / zones (ids only)
- DES-MOB-HD · DES-MOB-HD-HERO · DES-MOB-HD-ROWS · `#sc-hoat-dong` · LAY-HUB
- iOS: `Presentation/Features/HoatDong/*`
- Android: `presentation/feature/hoatdong/*`
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong`
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API: none · BFF: none
- T-HD-IOS-HUB done · T-HD-AND-HUB done · T-HD-NAV done · T-HD-AUTH done · T-BE n/a
- debt: hero asset missing (gradient OK) · 6 siblings pending_confirm
- next: `/agent-qa-mobile` (e2eQa ON · **cấm** mfeStdUrl / yarn start:std / e2e ở Dev)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/task/hoat-dong.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/STATUS.md

## Handoff next
| Role | Do |
|------|-----|
| QA | e2e-qa-mobile · store PNG · **cấm** mfeStdUrl |

<!-- compact schemaVersion=1 role=dev feature=hoat-dong taskId=task_3617ebb5 -->
