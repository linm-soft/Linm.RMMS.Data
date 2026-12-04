# Handoff compact — po

schemaVersion: 1
feature: cuc-nghiem-thu
packKind: hub
role: po
status: confirmed
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T05:05:00.000Z
taskId: task_3dc8614c

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent `to` pay / PhPay)
- formPattern: N/A (hub · no submit)
- mfe / be: BY-URL `/cuc/nghiem-thu` → AcceptHubPage · URL-MAP **api: —** · BE N/A · BFF none
- CTA P1: tileAccept → `cuc-nghiem-thu-danh-sach` (done) · tilePay = placeholder no nav · twin `hoat-dong-nghiem-thu` pending_confirm
- DoD: auth + title + 1 live tile + 1 placeholder pay · offline OK sau auth · dual iOS≡Android
- open questions: none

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
- demo=N/A · tabs=none

## Device AC (ids)
- AC-HUB-01..08 · AC-OUT-01 (no invent API/to pay/ERP/mfeStdUrl)

## API / tasks (ids only)
- api: — (hub)
- OUT: invent hub API · invent to pay · ERP · mfeStdUrl · gộp list/detail
- sibling: cuc-nghiem-thu-danh-sach=done · detail=done · hoat-dong-nghiem-thu=pending_confirm
- T-HUB-UI · T-HUB-SA · T-HUB-TL · T-HUB-DEV-IOS · T-HUB-DEV-AND · T-HUB-QA

## real-data
- §A/B: yes · static LOOKUP · GET — · §D/E none
- analyHash: sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-nghiem-thu-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu/handoff/data_analy-compact.md
