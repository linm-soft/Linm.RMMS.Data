# Handoff compact — design

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:30:00.000Z
taskId: task_4666ac77
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461

## Decisions
- changeScope: new_page (list inbox · filter status · **cấm** typed CRUD)
- formPattern: N/A (list + chips + CTA/nav sibling)
- thisAction: List FEEDBACK-LIST only · chips · CTA → moi · row → detail
- parent: `toi` `#meFeedback` · back only · **không** gộp shell
- kit_missing_confirm: implement_kit · LinmPrimaryButton · chip filter · LinmCard/LinmListRow · LinmBadge · EmptyChrome dual
- mfe / be: native · GET integration/feedbacks · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: search UI · export · body/media · invent nhan-dan · peer feedback overwrite
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Góp ý hệ thống | LargeTitle | lookup title |
| btnNew | Gửi góp ý mới | Button primary | → toi-gop-y-moi |
| statusFilter | Tất cả…Loại bỏ | Chip filter | query status |
| listEmpty | Chưa có góp ý. | Text empty | no mock |
| listError | Không tải được… | Text error | keep back |
| row.screenName | title | Text | screenName\|\|code\|\|— |
| row.status | badge | Badge | statusLabel |
| row.senderName / ticket* / confirmNote | meta | Text meta | optional hide |
| row.submittedAt | datetime | Text datetime | ICT · — |
| search / export / body | — | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGY-01 · DES-MOB-FEEDBACK-LIST · FEEDBACK-LIST · data-field=feedback
- filter=status chips · export=none · tabs=none · Leave N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- GET integration/feedbacks?page=1&pageSize=50[&status=]
- OUT: search UI · create/status/files · invent feedback paths
- siblings: toi-gop-y-moi · toi-gop-y-detail
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/STATUS.md
