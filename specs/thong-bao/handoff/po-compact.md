# Handoff compact — po

schemaVersion: 1
feature: thong-bao
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T09:56:00.000Z
taskId: task_e7c1831a
changeScope: new_page

## Decisions
- List inbox thông báo · 1 screen OP-02 · reload + unread mark-read · **cấm** typed CRUD / filter / export / detail / mark-all
- Data: GET `notification/inbox?page=1&pageSize=50` · POST `…/{id}/mark-read` · Notification · **cấm invent** `api/v1/ops` · **cấm ERP.***
- Guest !token → OP-06 CTA → `trang-chu` · read row disabled · no detail P1
- Parent shell/Home bell · peer `ops` same API **không** overwrite
- Title/unread/priority|type chips/sentAt\|createdAt ICT · dual kit · cấm mfeStdUrl / raw Alert
- CTX created · autoApprove ON · analy hash skip (`sha256:thong-bao-analy-20261119`)
- open questions: none · GAP-F-TB-01/02 hard OUT

## Screens / zones (ids only)
- OP-02 · OP-03 · OP-04 · OP-06 · btnReload · row.card · loading/empty/error/guest
- reviewUrl= (Design next)
- peerStdUrl= — (native)
- demo=N/A · filter=none · export=none · toolbar=reload

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Thông báo |
| btnReload | Toolbar | GET refetch |
| guestGate / CTA | Empty + primary | → trang-chu |
| listEmpty | Text empty | Không có thông báo |
| listError | Text error | Không tải được… |
| row.title | Text | GET title |
| row.unreadBadge | Badge/dot | isUnread |
| row.priority / type | Chip meta | ẩn nếu empty |
| row.sentAt | Text datetime | sentAt\|\|createdAt ICT |
| markRead | Row action | POST mark-read |
| search/filter/export/detail/mark-all | OUT | cấm invent |

## Action tree (ids)
- thong-bao (this) · back → shell · guest → trang-chu · reload GET · unread → mark-read

## Device AC (ids)
- AC-TB-01..15 · open/bind/empty/fail/reload/guest/mark-read/meta/datetime/back/dual/no-filter/auth

## API / gaps
- GET inbox + POST mark-read only on slug
- OUT: filter UI · mark-all · detail · invent ops · ERP.*
- Gaps: F-TB-01/02 · MOB-TB-NAV/DATA/PEER

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/thong-bao.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/data_analy-compact.md

## Next
| Role | Need |
|------|------|
| Design | OP-02/03/04/06 · dual kit · cấm filter/export/detail invent |
| SA | giữ Notification proxy · cấm ERP.* / invent api/v1/ops |
| TL/Dev | §B bind · pageSize=50 · peer ops no-overwrite |
