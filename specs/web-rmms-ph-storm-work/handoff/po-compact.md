# Handoff compact — po

schemaVersion: 1
feature: web-rmms-ph-storm-work
packKind: list
role: po
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631
writtenAt: 2026-11-14T11:46:00.000Z
taskId: task_e0abebe4
sourceFormReady: no
changeScope: edit_page

## Decisions
- Goal: 1 nút Hoạt động (stormWork/work) hub thiên tai · giữ placeholder · no Nav/list P1
- packKind=list · Grid/Report/filterBar Kind B = N/A (phone ≤430)
- Labels LOOKUP web-rmms-activity · cấm hardcode VN
- Live bind none · cấm disasters-as-storm-work · cấm invent StormWork* · cấm write
- Auth next= · public /cuc + hotline giữ
- Twin hub cùng rule · sibling doc/forecast/result OUT
- List /ung-pho (+twin) deferred · std alias hub-focus only
- BE Mobile.Bff :5202 · cấm ERP.* / Web BFF
- NOTE-SCOPE: packet new_page sai → edit_page confirmed

## AC (ids)
- AC-HUB 1–6 · AC-DATA 8–12 · AC-AUTH 13–14 · AC-STD 15–16 · AC-LIST deferred · AC-QA queued

## Screens / zones
- PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC
- sheet: docs/img/layout/home-support.jpg · layout-10-11.jpg
- mfeStdUrl: http://localhost:9301/web-rmms-ph-storm-work

## Leave
- sibling · list mount · Nav · disasters Live · invent API · write · ERP.* · Kind B · GPS/map · native · mock · legacy routes

## Open
- GAP-PH-STORM-WORK-API · GAP-PH-DOMAIN-MAP · GAP-PH-ROUTE-ALIAS · NOTE-* (carry)

## Next
- Design: prototype+reviewUrl hub placeholder · no list
- SA: DOMAIN-MAP khi có API · cấm map disasters=storm-work

## Full paths
- requirement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/po/requirement.md
- control-hint: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-control-hint.md
- real-data: D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-storm-work-real-data.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-storm-work/STATUS.md
