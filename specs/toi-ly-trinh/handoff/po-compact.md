# Handoff compact — po

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T14:46:00.000Z
taskId: task_718a426b
changeScope: new_page

## Decisions
- Sheet RO lý trình · 1 screen `ME-CHAINAGE` · **cấm** typed CRUD / filter / export
- Data: GET `auth/profile` enrich segments + confirmations · **cấm invent** ly-trinh · **cấm ERP.***
- CTA «Cập nhật lý trình» = nav sibling `xac-nhan-tuyen?cap-nhat=1` · **không** POST trên slug
- Parent back → `toi` · sibling STATUS draft = DEP note · không gộp
- Format span = web `spanLine` (GAP-F-TLT-01) · manager copy (GAP-F-TLT-04)
- dual iOS+Android · cấm mfeStdUrl / raw Alert · autoApprove ON
- open questions: none

## Screens / zones (ids only)
- ME-CHAINAGE · segment · confirmation · chainage.update · noSpan · noHistory
- reviewUrl= (Design next)
- peerStdUrl= — (native)
- demo=N/A · filter=none · export=none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Lý trình của tôi |
| currentTitle | SectionTitle | Lý trình hiện tại |
| segment.line | Text | spanLine |
| noSpan | Text empty | Chưa có tuyến… |
| historyTitle | SectionTitle | Lịch sử xác nhận |
| confirmation.when | Text datetime | vi-VN |
| confirmation.meta | Text | span / manager |
| noHistory | Text empty | Chưa có lần xác nhận. |
| updateChainage | Button primary | nav sibling · OUT POST |
| back | BackButton | → toi |

## Action tree (ids)
- toi-ly-trinh (this) · back → toi · refresh GET · update-chainage → xac-nhan-tuyen (sibling pending)

## Device AC (ids)
- AC-TLT-01..12 · open/bind/empty/manager/fail/CTA/refresh/back/dual/format

## API / gaps
- GET auth/profile only on slug
- OUT: POST route-confirm · invent ly-trinh · GIS · export · CRUD
- Gaps: F-TLT-01..04 · MOB-TLT-NAV/DATA · DEP-XNT sibling draft

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-action-tree.md
