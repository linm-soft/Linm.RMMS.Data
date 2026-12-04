# Handoff compact — data_analy

schemaVersion: 1
feature: toi-ly-trinh
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:43:00.000Z
taskId: task_062afa92

## Decisions
- changeScope: new_page (sheet RO · **cấm** typed CRUD)
- formPattern: N/A (2 cards display + primary CTA nav)
- mfe / be: BY-URL `/toi/ly-trinh` → MyChainagePage · GET `auth/profile` + AuthProfileEnrichMiddleware (`segments`/`confirmations`) · **cấm ERP.***
- parent: `toi` `#meChainage` · back only
- sibling write: `xac-nhan-tuyen?cap-nhat=1` · **không** POST trên slug
- open questions: none
- filter: none · export: none (toolbar theo web)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Lý trình của tôi | LargeTitle | shell title |
| currentTitle | Lý trình hiện tại | SectionTitle | — |
| segment.line | span format | Text | GET segments · GAP-F-TLT-01 |
| noSpan | Chưa có tuyến… | Text empty | empty segments |
| historyTitle | Lịch sử xác nhận | SectionTitle | — |
| confirmation.when | datetime | Text datetime | confirmedAt |
| confirmation.meta | span / manager | Text | GAP-F-TLT-04 |
| noHistory | Chưa có lần xác nhận. | Text empty | — |
| updateChainage | Cập nhật lý trình | Button primary | nav sibling · OUT POST |

## Screens / zones (ids only)
- ME-CHAINAGE · data-field=segment · data-field=confirmation · data-field=chainage.update
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- GET auth/profile (enrich segments + confirmations)
- OUT: POST route-confirm · invent ly-trinh · GIS chainage · export
- sibling: xac-nhan-tuyen (pending_confirm / STATUS draft)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: load/empty/CTA-nav · refresh after sibling

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-ly-trinh-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-ly-trinh.md
