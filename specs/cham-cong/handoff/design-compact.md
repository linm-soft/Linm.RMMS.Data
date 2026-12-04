# Handoff compact — design

schemaVersion: 1
feature: cham-cong
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:15:00.000Z
taskId: task_3ad96f2b
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:cham-cong-mobile-design-20261120
contentHashPrior: sha256:cham-cong-mobile-hub-20261119

## Decisions
- changeScope: new_page (hub Chấm công · **cấm** typed CRUD / ERP.* / Excel)
- formPattern: hero check-in GPS + 7-day list · Pattern B CTA
- thisAction: Hub only · GET+POST patrol/attendance-logs · **không** gộp supervise/zone/Face-NFC
- kit_missing_confirm: implement_kit · LinmLargeTitle · LinmSegment · LinmHeroCard/Action · LinmSectionLabel · LinmListRow · GpsDenyModal · Toast dual
- mfe / be: native · **cấm** mfeStdUrl · DOMAIN Patrol · Step 4b N/A
- empty: live-only [] / hero «—» · **cấm** demoDays
- filter: none · export: none · demo: N/A
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- siblings: cham-cong-report · cham-cong-day · cham-cong-log (pending_confirm · cấm start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| largeTitle | Chấm công | LargeTitle | hub |
| segPatrol/segAtt | Tuần đường / Chấm công | Segment | idx 0 pop · 1 owner |
| hero | status + GPS meta | HeroCard | Chưa/Đã chấm |
| checkIn | Chấm vào | Button primary | POST + GPS · Pattern B |
| report | Báo cáo | Button ghost | → cham-cong-report |
| section7d | 7 ngày gần đây | SectionLabel | |
| dayRows | day · time · badge | ListRow | tap → day |
| gpsDeny | GpsDenyModal | Modal | DES-MOB-GPS-DENY · no POST |

## Screens / zones (ids only)
- ATT-01 / `#sc-attendance` · DES-MOB-ATT · data-feature=web-rmms-attendance
- DES-MOB-GPS-DENY · gpsDeny
- filter=none · export=none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/android/index.html
- query: ?empty=1 · ?checked=1 · ?deny=1 · ?offline=1
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET/POST patrol/attendance-logs · GET by id (sibling only)
- OUT: invent /attendance/report|zones · ERP.* · Excel · Face-NFC · supervise
- real-data §A/§B: PASS · map: none
- Gaps: NAV-01 · SCR-01 · API-01 · EMPTY-01 · CTA-01 (design PASS)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cham-cong-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cham-cong/STATUS.md
