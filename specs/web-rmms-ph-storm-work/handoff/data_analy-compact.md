# Handoff compact — data_analy

schemaVersion: 1
feature: web-rmms-ph-storm-work
packKind: list
role: data_analy
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631
writtenAt: 2026-11-14T11:42:00.000Z
taskId: task_7c29f6a3
sourceFormReady: no

## Decisions
- changeScope: edit_page (packet new_page+Asset cwd = sai · Delta+CTX+STATUS = edit_page Mobile)
- formPattern: Mobile hub placeholder card · no ERP Kind B · no write · master=no demo
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile · phone max-width 430
- be: D:/AI-QLBD/Linm.RMMS.WebService cite Report disasters/rpt-thien-tai (≠ storm-work) + Mobile.Bff :5202 · cấm ERP.* / Web BFF client
- 1 nút only: hub `/cuc/thien-tai` row `work` · giữ stormWork+stormWorkSub · giữ «Chưa có màn hình.» · giữ data-placeholder=1 · **cấm** Nav
- Twin: `/hoat-dong/thien-tai` cùng StormHubPage nếu hàng có · cấm nút anh em (doc/forecast/result out)
- List `/cuc/thien-tai/ung-pho` (+ twin) **deferred** — chờ API hoạt động ứng phó
- Auth: chưa token → replace `/dang-nhap?next=<path>` · giữ mở `/cuc` + `/cuc/duong-day-nong`
- Live: **none P1** · cấm bind GET report/disasters as storm-work · cấm invent StormWork* · cấm POST/PUT/DELETE
- Labels: useFormOptions web-rmms-activity / LOOKUP_STATIC stormWork+stormWorkSub+placeholder
- filterBar: N/A · GPS out · legacy activity routes out từ hub
- open: GAP-PH-STORM-WORK-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-FEATURE-ATTR

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.work | stormWork/Sub | Placeholder | giữ data-placeholder=1 · no Nav |
| hub.placeholder | placeholder | Text RO | «Chưa có màn hình.» giữ |
| hub.doc/forecast/result | — | — | OUT sibling |
| list.* | — | — | deferred / none P1 |
| auth.gate | login | Navigate | next= path |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- reviewUrl: (Design)
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-work · product hub `/cuc/thien-tai`

## API / tasks (ids only)
- Live bind: none P1 · sourceFormReady=no
- Nearest cite only: GET api/v1/report/disasters · mobile-bff proxy · web-bff cite · rpt-thien-tai
- Auth session / dang-nhap next=
- real-data §A+§B GAP PASS · §D map out · §E chrome PASS (placeholder)

## UNCLEAR
- GAP-PH-STORM-WORK-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-SCOPE · NOTE-PEER-SIBLING · NOTE-NEAR-DISASTERS · NOTE-LABEL-SHEET · NOTE-OLD-ROUTE · NOTE-MFE-FEATURE-ATTR

## Full paths (Read only if needed)
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-real-data.md
- context: D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-storm-work.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/STATUS.md
