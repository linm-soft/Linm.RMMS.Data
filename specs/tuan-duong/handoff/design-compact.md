# Handoff compact — design

schemaVersion: 1
feature: tuan-duong
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:45:00.000Z
taskId: task_ac1dc6bf
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
analyHash: sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68
hashSkip: yes

## Decisions
- changeScope: new_page (hub · PatrolHubPage · **cấm** typed CRUD / FilterBar/export)
- formPattern: N/A (hub · POST begin-shift · mo-ca/ket-ca = siblings)
- kit_missing_confirm: N/A · reuse hub kit dual (cite patrol-home)
- mfe / be: native_dual · BFF patrol proxy · **cấm** ERP.* · invent TuanDuongController · mfeStdUrl
- peer: cite patrol-home · **cấm** overwrite · **≠** Activity cuc/hoat-dong
- design_confirm: approve (autoApprove=ON)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tuần đường | LargeTitle | LOOKUP |
| navSync | Lưu trữ | IconButton | → luu-tru · badge |
| segPatrol/Attendance | Segment | Segment | idx0 this · idx1 cham-cong |
| hero.* | Ca / empty | Hero+Progress+Signal | live · cấm sample |
| startOptions | Bắt đầu ca | ListRow | POST sessions |
| btnOpenSession | Mở ca | PrimaryButton | → tuan-duong-mo-ca |
| btnPinHere / CheckIn / Map | CTAs | Button | GPS / siblings |
| kpi.* | 3 KPI | KpiStrip | derived / — |
| today.* | Hôm nay | List expand | → detail |
| quick.* | Thao tác nhanh | ListRow | roleCaps |
| staff.* | Ca nhân sự | Search+List | !ordinary |
| toast.* | load/start/checkIn | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TD-HUB `#sc-tuan-duong` · patrol-hero* · patrol-kpi · patrol-today* · patrol-quick · patrol-staff* · patrol-segment
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/ios/index.html#sc-tuan-duong
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/android/index.html#sc-tuan-duong
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo=N/A · route `/tuan-duong`

## API / tasks (ids only)
- GET patrol/sessions (self|staff) · GET patrol/check-ins · GET start-options · POST begin-shift
- OUT: invent tuan-duong ctrl · ERP · mfeStdUrl · PUT ket-ca / FilterBar trên hub · gộp Activity · mock hero
- Gaps: GAP-MOB-TD-HUB-01..05 PASS design · Step 4b N/A
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) · e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tuan-duong-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tuan-duong/STATUS.md
