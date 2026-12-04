# Handoff compact — po

schemaVersion: 1
feature: cong-viec-nhat-ky
packKind: list
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:10:00.000Z
taskId: task_4cfdb2c9

## Decisions
- changeScope: new_page (WORK-G · WO header · timeline derive · empty/retry · **cấm** typed CRUD / export / POST invent)
- packKind: **list** (PO chốt · BY-URL/STATUS · ≠ overwrite peer mnt-log sheet)
- formPattern: N/A (readonly timeline)
- thisAction: Nhật ký xử lý only · entry cong-viec act.log done · `?id=` · back → cong-viec
- mfe / be: BY-URL `/cong-viec/nhat-ky` → MntLogPage · GET `maintenance/work-orders/{id}` · init-data · Maintenance · **cấm ERP.*** · **cấm** `…/logs`
- filter: none · export: none · toolbar: none · tabs: none
- autoApprove: ON · e2eQa: ON (queued QA only)
- open: GAP-MOB-CVNK-HIST-01 DEFER · URLMAP-01 SA · ENTRY-01 done-only · CMT-01 chat sibling · PACK-01 closed list

## Screens / zones (ids only)
- WORK-G · woHeader · timeline · emptyState · emptyTimeline · roHint
- peerStdUrl= — · mfeStdUrl **cấm** · demo=N/A

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nhật ký công việc | LargeTitle | LOOKUP |
| woHeader.* | code/title/status/route/type | Card RO | GET {id} |
| timeline.* | mốc xử lý | Timeline | derive P1 · newest-first |
| empty/retry/back | Chưa có nhật ký | Empty | missing id / fail |
| export/CRUD/POST/logs | — | OUT | cấm invent |

## Action tree (1=1)
```
cong-viec → cong-viec-nhat-ky (THIS) · chrome back/header/timeline/empty cùng slug
```
enqueue siblings: **cấm** start

## Device AC (ids)
- AC-NAV · AC-HDR · AC-TL · AC-EMPTY · AC-ERR · AC-RO · AC-KIT · AC-AUTH

## API (ids only)
- GET maintenance/work-orders/{id}
- GET maintenance/work-orders/init-data (opt)
- OUT: …/logs · progress POST · comments · invent API · export

## real-data
- §A/B: yes · §D map: none · §E: offline/load/empty/error/missingId · **cấm** fake

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cong-viec-nhat-ky-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec-nhat-ky/handoff/data_analy-compact.md
