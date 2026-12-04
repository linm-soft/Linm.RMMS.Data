# Handoff compact — design

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:00:00.000Z
taskId: task_d54f7c85
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tlt-ctrl-20261119a

## Decisions
- changeScope: new_page (sheet RO · **cấm** typed CRUD)
- formPattern: N/A (2 cards display + primary CTA nav)
- thisAction: Sheet ME-CHAINAGE only · GET profile bind · CTA nav sibling · **không** POST
- parent: `toi` `#meChainage` · back only · **không** gộp shell
- kit_missing_confirm: implement_kit · LinmLargeTitle/TopBar · LinmCard · LinmPrimaryButton · LinmToast dual
- mfe / be: native · GET auth/profile enrich · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: invent ly-trinh · GIS · filter · export · POST trên slug
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Lý trình của tôi | LargeTitle | shell title |
| currentTitle | Lý trình hiện tại | SectionTitle | — |
| segment.line | spanLine | Text | GAP-F-TLT-01 |
| noSpan | Chưa có tuyến… | Text empty | GAP-F-TLT-03 |
| historyTitle | Lịch sử xác nhận | SectionTitle | — |
| confirmation.when | datetime | Text datetime | vi-VN |
| confirmation.meta | span / manager | Text | GAP-F-TLT-04 |
| noHistory | Chưa có lần xác nhận. | Text empty | — |
| updateChainage | Cập nhật lý trình | Button primary | nav sibling · OUT POST |
| toastFail | Không tải được lý trình. | Toast | load fail |

## Screens / zones (ids only)
- DES-MOB-CHAINAGE · ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- filter=none · export=none · tabs=none · Leave N/A
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- GET auth/profile (enrich segments + confirmations)
- OUT: POST route-confirm · invent ly-trinh · GIS · export · CRUD
- sibling: xac-nhan-tuyen?cap-nhat=1 (DEP-XNT)
- real-data §A/§B: PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/STATUS.md
