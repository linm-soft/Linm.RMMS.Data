# Handoff compact — dev

schemaVersion: 1
feature: web-rmms-ph-patrol-inspect
packKind: list
role: dev
status: done
skillVersion: 2026.09.05.03
contentHash: sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a
writtenAt: 2026-11-14T09:45:00.000Z
taskId: task_99c34bf0
changeScope: edit_page
autoApprove: ON
e2eQa: ON (queued qa only)
nextRole: qa

## Decisions
- changeScope: edit_page · formPattern: Mobile List(+Detail RO) ≤430 · Kind B N/A
- Hub patrolInspect+Sub wired → `/cuc/tuan/tuan-kiem` (+ twin) · bỏ placeholder
- Alias `/web-rmms-ph-patrol-inspect` → product · detail `/:id`
- Live: picker sessions?patrolType=Tuần kiểm → sessionId required → findings + journal + detail RO
- Auth next=/cuc/tuan/tuan-kiem · public /cuc+hotline keep
- Labels: useFormOptions web-rmms-activity / LOOKUP patrolInspect+Sub
- BE Step 4b: wire-only · API mới=none · migration=skip · DOMAIN-MAP row OK
- Build: MFE yarn build PASS · BE dotnet build PASS · e2e skipped
- T-* all done · Leave invent/write/peer/KindB/without-session
- next: qa · e2e queued QA only

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| hub.patrolInspect | patrolInspect/Sub | Button/Nav | T-HUB · → /cuc/tuan/tuan-kiem |
| hub.twin | same | Button/Nav | twin list wired |
| session.picker | Tuần kiểm | Select | T-PICKER · sessions?patrolType= |
| list.sessionId | sessionId | Query | required |
| list.row | code/kind/status/km/hangMuc/dueAt | ListRow | T-LIST RO+pager |
| journal.lines | reviewed | ListRow RO | T-JOURNAL |
| detail | PatrolFindingDto | Text RO | T-DETAIL |
| auth.gate | login | Navigate | T-AUTH next= |
| empty/error | Empty+retry | Empty+Button | toast · cấm alert |

## Screens / zones (ids only)
- PH-00 · PH-HUB · PH-TWIN · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC
- mfeStdUrl: http://localhost:9301/web-rmms-ph-patrol-inspect
- productRoute: /cuc/tuan/tuan-kiem · /:id · twin /hoat-dong/tuan/tuan-kiem

## API / tasks (ids only)
- API-01 GET …/patrol/sessions?patrolType=Tuần kiểm
- API-02 GET …/patrol/findings?sessionId=&page&pageSize
- API-03 GET …/sessions/{id}/reviewed-journal-lines
- API-04 GET …/findings/{id}
- T-HUB…T-PARITY done · AC-G01..G14 ready for QA
- debt: search = client filter (FindingListQuery no search)

## UNCLEAR
- (none blocking)

## Full paths (Read only if needed)
- implement: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/implement/web-rmms-ph-patrol-inspect.md
- STATUS: D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/STATUS.md
- mfe: D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPatrolInspect/
- next: qa · qa/scenarios.md
