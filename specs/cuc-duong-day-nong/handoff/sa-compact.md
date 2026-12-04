# Handoff compact — sa

schemaVersion: 1
feature: cuc-duong-day-nong
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:50:00.000Z
taskId: task_0e21a51f
contentHash: sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002
changeScope: new_page
formPattern: N/A
solution_confirm: approve

## Decisions
- changeScope: new_page (native) · web HotlinePage live
- packKind: sheet · formPattern: N/A · tabs: none
- mfe / be: peer `/cuc/duong-day-nong` · api none · BFF none · cấm invent hotline API · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: none (static) · OS tel:1900545570 · CTA nav phan-anh (sibling cite only)
- entity / migration: none / none · Step 4b N/A
- TZ / XCO / SHARE: N/A / N/A / N/A
- offline: sheet opens offline (bundled) · dialer OS · no BFF on appear
- GPS/camera/push: N/A · store: no localhost/LAN in solution
- sibling: phan-anh pending_confirm · cấm auto start (GAP-MOB-ACT-06)
- solution_confirm: approve (autoApprove ON)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| bandHot | hero | Image | bg-hotline.jpg asset |
| orgTitle | Cục Đường bộ Việt Nam | Text | LOOKUP_STATIC |
| hotlineNumber | 1900 545 570 | PhoneLink | tel:1900545570 |
| addressValue | Ô D20… Hà Nội | Text | LOOKUP_STATIC |
| btnMail | Gửi phản ánh, kiến nghị | NavLink | → phan-anh |
| navBack | back | BackButton | → hub cuc |

## Screens / zones (ids only)
- DES-MOB-HOTLINE · HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- peerStdUrl: —
- real_view_parity: v1

## API / tasks (ids only)
- FormMode↔API: none · OS tel derived
- BFF table: all — · sibling cite POST /incident/incidents on phan-anh
- entity/migration: none · TZ/XCO/SHARE: N/A
- next: `/agent-team-lead-mobile` · `task/cuc-duong-day-nong.md`
- `devSlash`: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/be/solution-discovery.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/STATUS.md
