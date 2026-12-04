# Handoff compact — dev

schemaVersion: 1
feature: hoat-dong-tuan
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T17:20:00.000Z
contentHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
priorHash: sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4
taskId: task_b7e30d59
autoApprove: ON
e2eQa: ON (queued QA)
changeScope: new_page
lane: mobile

## DoR
- T-IOS-HDTUHUB / T-AND-HDTUHUB: PASS
- implement/ios.md · implement/android.md: done
- VERIFY: xcodegen + xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet build PASS
- Step 4b / T-BE / T-BFF: n/a (api: — · BFF none)
- twin_share: reuse PatrolActivityPage layout · **cấm** overwrite cuc-tuan
- UNCLEAR: none

## Decisions
- Hub owner `#sc-hoat-dong-tuan` · DES-MOB-HDTU · LAY-PAT · PH-HUB · LOOKUP title/subs · đúng 2 tiles
- Entry: `hoat-dong.rowPatrol` → push hub · back parent · deep link `/hoat-dong/tuan`
- CTA: tileRoad → twin share `cuc-tuan-tuan-duong` · tileInspect → twin share `cuc-tuan-tuan-kiem`
- BFF/API: none · mfeStdUrl: — · **cấm** invent hub API · ERP.* · tile 3+ · CRUD
- sibling pending_confirm: cấm auto start feature packs

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | Text/NavTitle | LOOKUP patrolTitle |
| navBack | BackButton | → hoat-dong |
| tileRoad | HubTile | → twin list tuan-duong |
| tileRoadSub | Text | LOOKUP patrolRoadSub |
| tileInspect | HubTile | → twin list tuan-kiem |
| tileInspectSub | Text | LOOKUP patrolInspectSub |

## Screens / zones (ids only)
- DES-MOB-HDTU `#sc-hoat-dong-tuan` · LAY-PAT · PH-HUB · TILE-ROAD · TILE-INSPECT
- reviewUrlIos/Android = design compact · peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · api: —
- T-IOS-HDTUHUB · T-AND-HDTUHUB: done
- T-BE/T-BFF/Step4b: n/a
- T-QA-HDTUHUB: queued `/agent-qa-mobile`

## Debt
- sibling `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` = pending_confirm (tiles use twin share)

## UNCLEAR
- none

## Full paths
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/STATUS.md

## Handoff → QA
- Next: `/agent-qa-mobile` · T-QA-HDTUHUB · AC-HUB-01..07 · Maestro slug
- Must: dual hub · LOOKUP · 2 tiles · nav sibling · offline OK
- Must not: e2e ở Dev (done) · mfeStdUrl · invent API
