# Handoff compact — sa

schemaVersion: 1
feature: web-rmms-layout
packKind: list
role: sa
status: done
skillVersion: 2026.09.05.03
writtenAt: 2026-11-14T03:45:00.000Z
contentHash: sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009
taskId: task_00ff304e
autoApprove: ON
solution_confirm: approve

## Decisions
- changeScope: edit_page · formPattern: Full page phone hub/nav · Kind B N/A
- domain: Notification/notification · DOMAIN-MAP row applied · UNCLEAR-DOMAIN-MAP-LAYOUT resolved
- FormMode↔API: door/hub/menu/child = nav|placeholder only · auth.gate=session · profile.chip=GET auth/profile opt
- API mới: none · entity/migration: none/skip · parent JSON: n/a
- BFF: Mobile.Bff :5202 mobile-bff/api/v1 · cấm Web BFF · cấm ERP.* · cấm invent Layout CRUD
- TZ=n/a · XCO=n/a · SHARE=tenant_keep (autoApprove gates)
- Hub=six · menu tờ works→/cuc/tai-san · map→/ban-do · mail→/phan-anh · inner placeholder
- DES-GRID / filterBar / report: N/A
- open→Dev: GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP · UNCLEAR-CATALOG-PATH keep tờ+CTX
- next: team_lead · e2e queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| door.* | info/work/hot | Button/Nav | /cuc |
| hub.6 | plan…report+sub | Button/Nav | no asset row |
| asset.* | tiles/search | Placeholder | no deep list |
| info.map/works | map/works | Nav | menu tờ |
| hot.mail | mail | Nav | → /phan-anh |
| child hubs | plan…rpt | Placeholder | đúng nhãn/sub |
| auth.gate | login | Button | next=/cuc/dbvn |
| profile.chip | role | Nav opt | GET auth/profile |

## Screens / zones (ids only)
- LAY-00 · LAY-M1 · LAY-M2 · LAY-HUB · LAY-ASSET · LAY-MAP · LAY-M4 · LAY-MAIL · LAY-PLAN · LAY-PAT · LAY-NT · LAY-STORM · LAY-ATGT · LAY-RPT · BANNER · auth.gate
- reviewUrl=file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html
- peerStdUrl=http://localhost:9301/web-rmms-layout · /ban-do · /phan-anh

## API / tasks (ids only)
- FormMode↔API: nav-only + session · API-01 GET auth/profile (cite)
- TZ=n/a · XCO=n/a · SHARE=tenant_keep
- T-* (TL): hub=6 · menu wire · inner ph · media header · auth gate

## UNCLEAR
- GAP-LAY-* → Dev
- UNCLEAR-CATALOG-PATH keep tờ+CTX
- UNCLEAR-DOMAIN-MAP-LAYOUT = resolved

## Full paths (Read only if needed)
- sa: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/be/solution-discovery.md
- design: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/design.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-real-data.md
- DOMAIN-MAP: D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md
- next: team_lead · task/web-rmms-layout.md
