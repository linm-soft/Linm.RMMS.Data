# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-duong-day-nong
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:20:19.000Z
taskId: task_e3f8a3d9

## Decisions
- changeScope: new_page (native) · web HotlinePage live
- formPattern: N/A (static sheet · no form submit on owner)
- mfe / be: web `/cuc/duong-day-nong` · URL-MAP api — · BFF none · cấm invent hotline API
- CTX: MISSING `docs/context/features/cuc-duong-day-nong.md` — PO tạo từ artifacts
- open questions: none (UI) · CTX file gap for PO

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| bandHot | hero photo | Image | bg-hotline.jpg |
| orgTitle | Cục Đường bộ Việt Nam | Text | LOOKUP org |
| hotlineNumber | 1900 545 570 | PhoneLink | tel:1900545570 |
| addressValue | Ô D20… Hà Nội | Text | LOOKUP addressValue |
| btnMail | Gửi phản ánh, kiến nghị | NavLink | → phan-anh |

## Screens / zones (ids only)
- `#sc-cuc-hotline` · web `LAY-M4` · `data-testid=cuc-hotline`
- tabs: none
- entry: hub `cuc` door hot
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: none (static)
- BFF table: all — · sibling `phan-anh` POST /incident/incidents (cite only)
- real-data §A/B: PASS · §D map none · §E progress none
- sibling enqueue: `phan-anh` pending_confirm (reuse · cấm auto start)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/STATUS.md
