# Handoff compact — data_analy

schemaVersion: 1
feature: cuc-nghiem-thu
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T04:58:32.000Z
taskId: task_20123560

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent `to` pay / PhPay)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/cuc/nghiem-thu` → AcceptHubPage · URL-MAP **api: —** · BE N/A trên slug · BFF none
- CTA P1: tileAccept → `cuc-nghiem-thu-danh-sach` (done) · tilePay = placeholder no nav · twin `hoat-dong-nghiem-thu` pending_confirm
- open questions: none on live hub path

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu, thanh toán | Text | LOOKUP acceptTitle |
| navBack | (dbvn/hoat-dong) | BackButton | useActivityBase |
| tileAccept | Nghiệm thu | HubTile/NavLink | → cuc-nghiem-thu-danh-sach |
| tileAcceptSub | Quản lý hồ sơ… | Text | LOOKUP acceptListSub |
| tilePay | Thanh toán | HubTile placeholder | no to · data-placeholder=1 |
| tilePaySub | Quản lý hồ sơ… | Text | LOOKUP acceptPaySub |
| tilePayPending | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- LAY-NT · PH-HUB · `#sc-cuc-nghiem-thu` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- api: — (hub)
- OUT: invent hub API · invent to pay · ERP · mfeStdUrl · gộp list/detail
- sibling: cuc-nghiem-thu-danh-sach=done · cuc-nghiem-thu-danh-sach-detail=done · hoat-dong-nghiem-thu=pending_confirm
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: none

## UNCLEAR
- none on live hub (api — · web SSOT AcceptHubPage · pay intentionally placeholder)

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-nghiem-thu.md
