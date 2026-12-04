# Handoff compact — dev

schemaVersion: 1
feature: tuan-kiem
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T06:12:00.000Z
taskId: task_96a235ab
autoApprove: ON
e2eQa: ON
contentHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
priorTeamLeadHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
priorSaHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8
bffContentHash: sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8

## Decisions
- changeScope: new_page (hub InspectHubPage · **cấm** typed CRUD / FilterBar / ERP.*)
- formPattern: N/A · **không** POST/PUT trên hub
- route_confirm: route_a · `/tuan-kiem` · `/field/tuan-kiem` → `#sc-tuan-kiem`
- thisAction: Hub GET-only · cite peer tuan-duong · **≠** CucTuanTuanKiem Activity
- mfe / be: native_dual · **cấm** mfeStdUrl · Step 4b SKIP · T-BE n/a
- empty: live `[]` / hero `—` · **ẩn** checkInCount (GAP-TK-CTX-05)
- offline: GET fail → toast · **cấm** invent queue API
- GPS: N/A hub
- open questions: none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Tuần kiểm |
| inspect-hero | Hero | idle/live/multi · ẩn checkIn |
| btn-open-inspect | PrimaryButton | toast mo-dot stub |
| inspect-assigned-routes | ListRow | start-options |
| inspect-work ×6 | ListRow | needSession/pickSession |
| inspect-active | CardList | detail stub toast |
| inspect-ended | List+badge | self\|staff |
| toast.* | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TK-HUB `#sc-tuan-kiem`
- iOS: `Presentation/Features/TuanKiemHome/*`
- Android: `presentation/feature/tuankiemhome/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/ios/index.html#sc-tuan-kiem
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/ui/prototype/android/index.html#sc-tuan-kiem
- mfeStdUrl=cấm · peerStdUrl=—

## API / tasks (ids only)
- API-01 GET patrol/sessions (active self · patrolType=Tuần kiểm)
- API-02 GET patrol/sessions (ended day self|staff)
- API-03 GET patrol/sessions/start-options (Tuần kiểm)
- T-TK-IOS-01..04 **done** · T-TK-AND-01..04 **done** · T-BE n/a
- VERIFY: iOS xcodegen+xcodebuild iPhone 17 Pro Max PASS · Android assembleDebug PASS · BFF dotnet build PASS
- OUT: invent TuanKiemController · ERP · mfeStdUrl · POST hub · FilterBar · Activity gộp · KPI check-in
- Gaps closed: GAP-MOB-TK-HUB-01..05 · GAP-TK-CTX-05
- debt: sibling mo-dot/detail/nhom/so/tan-suat/ket-ca toast stub
- next: /agent-qa-mobile · T-TK-QA-01 · **cấm** Dev e2e · GAP-PKT-ROLE-01 stop

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-kiem/STATUS.md
