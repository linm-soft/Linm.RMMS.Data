# Handoff compact — po

schemaVersion: 1
feature: cuc-atgt
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T06:52:00.000Z
taskId: task_274ff69e
analyContentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1

## Decisions
- changeScope: new_page (hub static · formPattern=N/A · **cấm** typed CRUD / Lưu)
- mfe / be: BY-URL `/cuc/atgt` · api — · BFF none · **cấm** ERP.* · mfeStdUrl
- AC DoD: auth + LOOKUP title + hero + 2 PlaceholderRow pending + focus scroll
- CTA P1: **none** (cả 2 row no `to`) · twin hoat-dong-atgt pending_confirm
- kids: **cấm** invent listDeferred / bao-cao / ket-qua · tap row = no-op
- open questions: none
- GAP-PO-DEMO-RESCAN-01: hash skip · không re-scan demo

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | An toàn giao thông | Text | LOOKUP safetyTitle · shield |
| navBack | Quay lại | BackButton | → cuc-dbvn / hoat-dong |
| heroPhoto | (safety) | Image | bg-safety-hq.jpg · ≠ map |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | no to · pending |
| rowResult | Kết quả xử lý | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- #sc-cuc-atgt · LAY-ATGT · PH-HUB · reviewUrl=(Design)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · hash skip analy
- tabs: none

## API / tasks (ids only)
- api: — (hub) · BFF none · Step 4b N/A
- OUT: invent Safety* · listDeferred · ERP · mfeStdUrl · Lưu · asset ATGT tile
- sibling: hoat-dong-atgt=pending_confirm · 2 rows=không enqueue
- T-*: Design/SA/TL next · Device AC in requirement §6

## real-data
- §A/B: yes · analyHash sha256:d0009fa0…b42cdb1 · §D/E none

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/handoff/data_analy-compact.md
