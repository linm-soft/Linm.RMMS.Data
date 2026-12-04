# Handoff compact — data_analy

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:05:00.000Z
taskId: task_7e536c2e

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- formPattern: N/A (readonly list/timeline · no write mutate DoD)
- mfe / be: BY-URL `/cong-viec/nhat-ky` → MntLogPage · GET `maintenance/work-orders/{id}` · init-data · Maintenance · **cấm ERP.*** · **cấm** `…/logs`
- parent: cong-viec act.log (done) · `?id=` · back → cong-viec
- peer: mnt-log · web-rmms-mnt-log — **không** overwrite
- CTX: docs/context/features/cong-viec-nhat-ky.md (created this turn)
- open questions: GAP-MOB-CVNK-HIST-01 history DEFER · GAP-MOB-CVNK-URLMAP-01 URL-MAP list drift → GetById · GAP-MOB-CVNK-PACK-01 list vs peer sheet · GAP-MOB-CVNK-ENTRY-01 done-only · GAP-MOB-CVNK-CMT-01 chat sibling
- filter: none · export: none · toolbar: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký công việc | LargeTitle | LOOKUP |
| woHeader.* | code/title/status/route/type | Card RO | GET {id} |
| timeline.* | mốc xử lý | Timeline | derive P1 |
| empty/retry/back | Chưa có nhật ký | Empty | missing id / fail |
| export/CRUD/POST/logs | — | OUT | cấm invent |

## Screens / zones (ids only)
- WORK-G · woHeader · timeline · emptyState · emptyTimeline
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · toolbar=none

## API / tasks (ids only)
- GET maintenance/work-orders/{id}
- GET maintenance/work-orders/init-data (opt)
- OUT: …/logs · progress POST · comments · invent api/v1/cong-viec-nhat-ky · export
- enqueue: none mới từ slug (siblings đã parent cong-viec)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: offline/load/empty/error/missingId · **cấm** fake rows

## UNCLEAR
- none (GAPs documented · không chặn DoR)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cong-viec-nhat-ky.md
- peer: docs/context/features/mnt-log.md · cong-viec.md
