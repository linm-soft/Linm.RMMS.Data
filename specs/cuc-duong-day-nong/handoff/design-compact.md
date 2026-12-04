# Handoff compact — design

schemaVersion: 1
feature: cuc-duong-day-nong
packKind: sheet
role: design
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:45:00.000Z
taskId: task_46b16c30
contentHash: sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002
changeScope: new_page
formPattern: N/A
real_view_parity: v1

## Decisions
- changeScope: new_page (native) · web HotlinePage live
- packKind: sheet · formPattern: N/A · tabs: none
- mfe / be: peer `/cuc/duong-day-nong` · api none · BFF none · cấm invent hotline API · cấm ERP.* · cấm mfeStdUrl
- design_confirm: approve (autoApprove ON)
- demo-parity: PASS · Must open 0
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- sibling: phan-anh pending_confirm · CTA route only
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| bandHot | hero | Image | bg-hotline.jpg |
| orgTitle | Cục Đường bộ Việt Nam | Text | LOOKUP org |
| hotlineNumber | 1900 545 570 | PhoneLink | tel:1900545570 |
| addressValue | Ô D20… Hà Nội | Text | LOOKUP addressValue |
| btnMail | Gửi phản ánh, kiến nghị | NavLink | → phan-anh |
| navBack | back | BackButton | → hub cuc |

## Screens / zones (ids only)
- DES-MOB-HOTLINE · HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4`
- reviewUrl iOS: `ui/prototype/ios/index.html`
- reviewUrl Android: `ui/prototype/android/index.html`
- peerStdUrl: —
- real_view_parity: v1

## API / tasks (ids only)
- FormMode↔API: none (static) · OS tel derived
- sibling cite: phan-anh POST /incident/incidents
- next: `/agent-sa-mobile` · SA pending

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/html-to-native-map.md
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/review/demo-parity.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/prototype/android/index.html
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/STATUS.md
