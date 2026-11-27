# Handoff compact — po

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-13T20:40:00.000Z
taskId: task_6c316b3f
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009

## Decisions
- changeScope: edit_page (autoApprove)
- formPattern: Full page phone hub/nav · không Modal/Slideout Kind B
- Grid AC: N/A (không DES-GRID / LinErpListFilterBar)
- Report AC: N/A
- Leave: N/A dirty form · errors = useAlert/Modal · cấm native alert
- activity_hub=six · phone ≤430
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · mfeStdUrl http://localhost:9301/web-rmms-layout
- be: Linm.RMMS.WebService + Mobile.Bff :5202 · cấm ERP.* / Web BFF
- Menu tờ: works→/cuc/tai-san · map→/ban-do · mail→/phan-anh
- Inner child: placeholder only · cấm deep list/map/reflect từ ô trong
- Out: /trang-chu · phan-quyen/time-line · invent CRUD
- open: GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP · UNCLEAR-DOMAIN-MAP-LAYOUT · UNCLEAR-CATALOG-PATH
- next: /agent-design · autoApprove design_confirm · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| door.* | info/work/hot | Button/Nav | /cuc |
| hub.6 | plan…report+sub | Button/Nav | no asset row |
| asset.6+search | asset* | Tile/Placeholder | no deep list |
| info.map/works | map/works | Nav | menu tờ |
| hot.mail | mail | Nav | → /phan-anh |
| child hubs | plan/patrol/nt/… | Placeholder | đúng nhãn/sub |
| auth.gate | login | Button | next=/cuc/dbvn |

## Screens / zones (ids only)
- LAY-00 · LAY-M1 · LAY-M2 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-M4 · LAY-MAIL · LAY-PLAN · LAY-PAT · LAY-NT · LAY-STORM · LAY-ATGT · LAY-RPT
- Pattern=Full page · FormMode=n/a · devSlash=/agent-dev
- sheets: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- peerStdUrl: /ban-do · /phan-anh
- grid_standard: N/A · Leave: alert Modal only

## API / tasks (ids only)
- Auth login/session · optional GET auth/profile
- Cite peers only · no Layout CRUD
- real-data §A+§B PASS

## UNCLEAR
- GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP · UNCLEAR-DOMAIN-MAP-LAYOUT · UNCLEAR-CATALOG-PATH

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-real-data.md
- po: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/po/requirement.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
