# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009
writtenAt: 2026-11-14T04:10:00.000Z
taskId: task_7355a54c
autoApprove: ON
e2eQa: ON queued /agent-qa*

## Decisions
- changeScope: edit_page · formPattern: Full page phone hub/nav · Kind B N/A
- Hub=6 · REMOVE asset row trên `/hoat-dong` · GAP-LAY-HUB-7 closed
- Menu tờ: works→/cuc/tai-san · map→/ban-do · mail→/phan-anh · GAP-LAY-MENU-WIRE closed
- Inner child: placeholder only · GAP-LAY-INNER-DEEP closed
- alias `/web-rmms-layout` → `/cuc/dbvn` · product `/cuc*` `/hoat-dong*`
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone ≤430
- be: WebService + Mobile.Bff · Notification cite · API mới=none · migration skip · cấm ERP.*
- build: yarn build+typecheck PASS · BE+Bff Release PASS
- next: /agent-qa* · roleOnly stop · e2e cấm ở Dev

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| door.* | Button/Nav | /cuc |
| hub.6 | Button/Nav | no asset row |
| asset.* | Tile/Placeholder | /…/tai-san |
| info.map/works | Nav | menu tờ |
| hot.mail | Nav | → /phan-anh |
| child hubs | Placeholder | đúng nhãn/sub |
| auth.gate | Button | next=/cuc/dbvn |

## Screens / zones (ids only)
- LAY-00 · LAY-M1 · LAY-M2 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-M4 · LAY-MAIL · LAY-PLAN · LAY-PAT · LAY-NT · LAY-STORM · LAY-ATGT · LAY-RPT · BANNER · auth.gate
- mfeStdUrl=http://localhost:9301/web-rmms-layout
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html
- DES-GRID / filterBar: N/A

## API / tasks (ids only)
- FormMode↔API: nav|placeholder + session · profile opt GET auth/profile
- entity/migration: none
- T-UI-* ACTIVE Dev = done · T-QA-* = pending
- N/A: LIST/FILTER/CFG/FORM/ACT/LEAVE-dirty · BE-CRUD/UISCHEMA

## Debt
- UNCLEAR-CATALOG-PATH keep tờ+CTX
- LOOKUP_STATIC until OMS seed

## UNCLEAR
- none open for Dev

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/implement/web-rmms-layout.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
- next: qa · qa/scenarios.md
