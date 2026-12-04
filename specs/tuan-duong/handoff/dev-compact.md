# Handoff compact — dev

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:15:00.000Z
taskId: task_e8fe13f2
autoApprove: ON
e2eQa: ON
route_confirm: route_a
contentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorTlHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
priorSaHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
bffContentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68

## Decisions
- changeScope: new_page (hub PatrolHubPage · cite peer patrol-home in-place · **cấm** fork / FilterBar / ERP.*)
- formPattern: N/A (hub · POST begin-shift · mo-ca/ket-ca = siblings)
- mfe / be: native_dual · **cấm** mfeStdUrl · App→Bff only · Step 4b SKIP · T-BE n/a
- thisAction: Hub GET×3 + POST begin-shift · offline POST block+toast · staff=!ordinary(qlHat)
- empty: live-only [] / «—» · **cấm** sample
- GPS: pin handoff · không block load · **cấm** fake
- build: iOS xcodegen+xcodebuild iPhone 17 Pro Max PASS · Android assembleDebug PASS · BFF dotnet build PASS
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần đường | LargeTitle | LOOKUP |
| navSync | Lưu trữ | IconButton | → luu-tru · badge offline |
| segPatrol/Attendance | Segment | Segment | idx0 this · idx1 cham-cong |
| hero.* | Ca / empty | Hero+Progress+Signal | GET sessions · OS net |
| startOptions | Bắt đầu ca | ListRow | GET options → POST |
| btnOpenSession | Mở ca | PrimaryButton | → tuan-duong-mo-ca |
| btnPinHere / CheckIn / Map | CTAs | Button | GPS / siblings |
| kpi.* | 3 KPI | KpiStrip | derived / — |
| today.* | Hôm nay | List expand | sessions+check-ins |
| quick.* | Thao tác nhanh | ListRow | roleCaps |
| staff.* | Ca nhân sự | Search+List | qlHat only |
| toast.* | load/start/checkIn | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TD-HUB `#sc-tuan-duong` · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · patrol-segment · start-options
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/ios/index.html#sc-tuan-duong
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/android/index.html#sc-tuan-duong
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/tuan-duong` · alias `/field/tuan-duong`

## API / tasks (ids only)
- API-01 GET patrol/sessions · API-02 GET check-ins · API-03 GET start-options · API-04 POST begin-shift
- T-TD-IOS-01..04 **done** · T-TD-AND-01..04 **done** · T-BE n/a · T-TD-QA-01 queued
- OUT: invent tuan-duong ctrl · ERP · mfeStdUrl · PUT ket-ca / POST check-in trên hub · FilterBar · Activity · Step 4b
- Gaps: GAP-MOB-TD-HUB-01..05 **closed**
- next: /agent-qa-mobile · GAP-PKT-ROLE-01 stop
- debt: none blocking · demoActive/demoToday constants remain unused (quarantine)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/task/tuan-duong.md
- prior tl: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
