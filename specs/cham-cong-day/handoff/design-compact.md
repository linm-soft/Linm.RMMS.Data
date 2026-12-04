# Handoff compact — design

schemaVersion: 1
feature: cham-cong-day
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T02:20:00.000Z
taskId: task_accef34f
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:cham-cong-day-design-20261120
contentHashPrior: sha256:cham-cong-day-control-20261120

## Decisions
- changeScope: new_page · RO summary+logs · **cấm** typed CRUD / ERP.* / Excel
- packKind: **list** (PO chốt · BY-URL `/cham-cong/day/:key`) · full screen · **không** sheet
- formPattern: summary + log list · filter=none · export=none · RO
- thisAction: day detail only · GET patrol/attendance-logs + client dayKey
- kit_missing_confirm: N/A · LinmTopBar · Text · LinmBadge · LinmListRow · LinmSectionLabel · LinmEmptyChrome · LinmToast
- empty: live-only Nghỉ · fail empty+toast · **cấm** demoDays
- tap log → push cham-cong-log (sibling pending · **cấm** start)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack | Chấm công | BackButton | pop hub |
| title | Chi tiết ngày công | TopBar | fixed |
| dayHero | dayTitle | Text ≥24/28 | nav |
| dayBadge | Đủ công/Nghỉ/… | Badge | derived |
| rowRange | Khoảng giờ | ListRow | min/max |
| rowRoute | Tuyến · ca | ListRow | Route · «—» |
| rowCount | Số lần chấm | ListRow | count |
| sectionLogs | Các lần chấm | SectionLabel | hide empty |
| logRows | time · sub · badge | ListRow | → cham-cong-log |
| emptyDay | Không có lần chấm… | EmptyChrome | Nghỉ |

## Screens / zones (ids only)
- `#sc-attendance-day` · DES-MOB-ATT-DAY · data-feature=cham-cong-day
- filter=none · export=none · demo=N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/ios/index.html#sc-attendance-day
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/android/index.html#sc-attendance-day
- query: ?empty=1 · ?one=1 · ?offline=1
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET patrol/attendance-logs (client dayKey)
- OUT: invent path · POST/PUT/DELETE · ERP.* · Excel · GetById primary · mfeStdUrl
- real-data §A/§B: PASS · map: none
- Gaps: NAV-01 · SCR-01 · API-01 · EMPTY-01 · PACK-01 · LOG-01 (design PASS)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- siblings: cham-cong-log · cham-cong-report (pending · cấm start)
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-day-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong-day/STATUS.md
