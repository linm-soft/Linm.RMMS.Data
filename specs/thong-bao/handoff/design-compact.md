# Handoff compact — design

schemaVersion: 1
feature: thong-bao
packKind: list
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:02:00.000Z
taskId: task_f3249e7d
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:thong-bao-analy-20261119

## Decisions
- changeScope: new_page (list inbox · reload · unread mark-read · **cấm** typed CRUD)
- formPattern: N/A (list + reload + unread tap)
- thisAction: List OP-02 only · toolbar reload · unread → mark-read · guest → trang-chu
- parent: shell / Home bell · back only · **không** gộp shell
- kit_missing_confirm: implement_kit · LargeTitle/TopBar · reload · LinmListRow · unread badge · chips · EmptyChrome · LinmToast dual
- mfe / be: native · GET notification/inbox · POST mark-read · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: filter UI · mark-all · detail · invent api/v1/ops · peer ops overwrite
- open questions: none · GAP-F-TB-01/02 hard OUT

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thông báo | LargeTitle | OPS_LOOKUP_STATIC |
| btnReload | Làm mới | Toolbar | GET refetch |
| guestGate / CTA | Đăng nhập… | Empty+primary | → trang-chu |
| listEmpty | Không có thông báo | Text empty | no mock |
| listError | Không tải được… | Text error | retry |
| row.title | title | Text | GET title |
| row.unreadBadge | Chưa đọc | Badge/dot | isUnread |
| row.priority / type | chips | Chip meta | hide empty |
| row.sentAt | datetime | Text datetime | ICT · — |
| markRead | tap unread | Row action | POST mark-read |
| search/filter/export/detail/mark-all | — | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06 · data-list-surface=inbox
- filter=none · export=none · tabs=none · toolbar=reload · Leave N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html

## API / tasks (ids only)
- GET notification/inbox?page=1&pageSize=50
- POST notification/inbox/{id}/mark-read
- OUT: filter UI · mark-all · detail · invent ops · ERP.*
- peer: ops (done · không overwrite)
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md
