# Handoff compact — dev

schemaVersion: 1
feature: cong-viec
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:00:00.000Z
taskId: task_09c81ea7
slash: /agent-dev-ios + /agent-dev-android
autoApprove: ON
e2eQa: ON
contentHash: sha256:cong-viec-dev-dual-20261120a
contentHashPrior: sha256:cong-viec-tl-task-20261120a

## Decisions
- changeScope: new_page (list GV-W · filter sheet+orgBand · hub qlHat · peer toast · **cấm** typed CRUD / export / ERP.*)
- formPattern: N/A (list + filter · no write on primary DoD; `?mode=assign` → Estimate embed)
- thisAction: List GV-W dual · GET work-orders + road-routes/search · Work tab + Home tile + deep link `/cong-viec`
- Step 4b: SKIP · T-BE n/a · live Maintenance reuse · **cấm** invent api/v1/cong-viec · **cấm** mfeStdUrl
- siblings: detail/tien-do/nhat-ky/trao-doi/uoc-luong/van-de = toast P1 · pending_confirm · **cấm** start
- kit: implement_kit mapped (TopBar · orgBand · SearchField · ListRow hub · Card · Sheet · Empty · Toast)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Danh sách công việc | LargeTitle | GV-W |
| btnFilter | Lọc | Toolbar | filter.sheet |
| orgBand | summary/group | Band | page.summary |
| search | Tìm kiếm công việc… | SearchField | GET debounce |
| hubAssign | Giao việc xử lý | HubRow | qlHat → Estimate |
| card.* | title/org/facts/status | Card | toast detail P1 |
| act.* | chat/progress/log/estimate | Icon | toast siblings |
| export/CRUD | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-CV-LIST · GV-W · WORK-L · filter.sheet · row-mnt-hub · mnt-search · orgBand · DES-MOB-CV-ACTIONS
- filter=sheet+orgBand · export=none · toolbar=filter
- mfeStdUrl=cấm · peerStdUrl=—

## API / tasks (ids only)
- GET maintenance/work-orders?page&pageSize&search&routeName&fromDate&toDate&group&incidentId&status&overdue
- GET integration/road-routes/search
- OUT: invent cong-viec · ERP.* · export · POST progress/comments
- T-CV-IOS-01..04 · T-CV-AND-01..04 **done** · T-BE n/a · T-CV-QA-01 next

## VERIFY
- iOS xcodegen + xcodebuild iPhone 17 Pro Max + iPad Pro 13" M5 PASS
- Android :app:assembleDebug PASS
- BFF dotnet build PASS
- cấm e2e / start:std ở Dev · next=/agent-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/task/cong-viec.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md
