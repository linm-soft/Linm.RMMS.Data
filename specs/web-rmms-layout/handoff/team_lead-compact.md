# Handoff compact — team_lead

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: team_lead
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009
writtenAt: 2026-11-14T03:50:00.000Z
taskId: task_6629d6e4
autoApprove: ON
route_confirm: /web-rmms-layout (keep)

## Decisions
- changeScope: edit_page · formPattern: Full page phone hub/nav · Kind B CRUD N/A
- packKind=list STATUS nhưng surface hub/nav — §2a Kind B T-* = N/A (Grid/filter/CRUD)
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone ≤430
- be: RMMS.WebService + Mobile.Bff :5202 · Notification · cấm ERP.* / Web BFF / invent Layout CRUD
- Hub=six · menu tờ works→/cuc/tai-san · map→/ban-do · mail→/phan-anh · inner placeholder
- Leave dirty N/A · errors useAlert/Modal · cấm native alert
- open→Dev: GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP · UNCLEAR-CATALOG-PATH keep tờ+CTX
- next: /agent-dev · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| door.* | info/work/hot | Button/Nav | /cuc |
| hub.6 | plan…report+sub | Button/Nav | no asset row |
| asset.* | tiles/search | Placeholder | no deep list |
| menu tờ | map/works/mail | Nav | wire peers |
| child hubs | plan…rpt | Placeholder | đúng nhãn/sub |
| auth.gate | login | Button | next=/cuc/dbvn |

## Screens / zones (ids only)
- LAY-00 · LAY-M1 · LAY-M2 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-M4 · LAY-MAIL · LAY-PLAN · LAY-PAT · LAY-NT · LAY-STORM · LAY-ATGT · LAY-RPT · BANNER · auth.gate
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html
- peerStdUrl=http://localhost:9301/web-rmms-layout · /ban-do · /phan-anh
- DES-GRID / filterBar: N/A

## API / tasks (ids only)
- FormMode↔API: nav|placeholder + session · profile opt GET auth/profile · API mới=none
- ACTIVE T-*: T-UI-DOOR-01 · T-UI-HUB-01 · T-UI-MENU-01 · T-UI-ASSET-01 · T-UI-INNER-01 · T-UI-MEDIA-01 · T-UI-AUTH-01 · T-UI-ALERT-01 · T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-PERM-01 · T-QA-LAY-01 · T-QA-TYP-01 · T-QA-TAB-01
- N/A: T-UI-LIST/FILTER/CFG/FORM/ACT/LEAVE-dirty · T-BE-CRUD/UISCHEMA · T-QA-CRUD/FILTER*
- devSlash: /agent-dev (+ /dev-web-responsive · /dev-ui-review trên T-UI-RESP-01)
- deps: DOOR→HUB→MENU→ASSET→INNER · MEDIA/AUTH parallel · UX→RESP · QA after Dev

## UNCLEAR
- GAP-LAY-* → Dev
- UNCLEAR-CATALOG-PATH keep tờ+CTX

## Full paths (Read only if needed)
- task: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/task/web-rmms-layout.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/design.md
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/be/solution-discovery.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
- next: dev · implement/web-rmms-layout.md
