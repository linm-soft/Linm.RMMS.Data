# Team lead — Task — web-rmms-ph-patrol-inspect

> Status: **confirmed** · writtenAt `2026-11-14T10:05:00.000Z` · task `task_65397b4b`  
> Pack: `list` · changeScope=`edit_page` · formPattern=`Mobile List(+Detail RO)` · autoApprove=ON · e2eQa=queued QA

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-inspect` |
| Title | Tuần kiểm (Mobile) |
| Role | `team_lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** / Web BFF |
| productRoute | `/cuc/tuan/tuan-kiem` · detail `/:id` |
| mfeStdRoute | `/web-rmms-ph-patrol-inspect` → product (alias) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html` |

## Scope

- **edit_page** Mobile ≤430 · 1 nút hub `/cuc/tuan` `patrolInspect`+`patrolInspectSub` · bỏ placeholder «Chưa có màn hình.» · Nav → `/cuc/tuan/tuan-kiem`
- Twin `/hoat-dong/tuan` + list nếu hàng có · **cấm** nút anh em patrolRoad / bare old `/tuan-kiem` từ hub
- Live RO: picker → sessionId → findings + reviewed-journal-lines + detail · **cấm** invent `PhPatrolInspect*` · **cấm** POST/PUT/DELETE P1 · **cấm** findings-without-session
- Auth: chưa token → `/dang-nhap?next=/cuc/tuan/tuan-kiem` · giữ `/cuc` + `/cuc/duong-day-nong`
- Kind B filterBar / DES-GRID / GPS / map / write: **Out / N/A**
- Labels: `useFormOptions` web-rmms-activity / LOOKUP_STATIC `patrolInspect`+`patrolInspectSub` · **cấm** hardcode VN

## route_confirm

| Field | Value |
|-------|-------|
| action | mount_alias |
| mfeStdRoute | `/web-rmms-ph-patrol-inspect` |
| productRoute | `/cuc/tuan/tuan-kiem` |
| detail | `/cuc/tuan/tuan-kiem/:id` |
| twin (if row) | `/hoat-dong/tuan` → `/hoat-dong/tuan/tuan-kiem` |
| note | GAP-PH-ROUTE-ALIAS RESOLVED Design · Dev mount alias → product |

## FormMode ↔ API (carry SA)

| Zone | Mode | API |
|------|------|-----|
| PH-HUB / PH-TWIN | Nav | — (hub wire) |
| PH-01 picker | Select/List | `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần kiểm` → sessionId |
| PH-02 list | List RO + pager | `GET …/patrol/findings?sessionId=&page&pageSize` |
| PH-03 journal | List RO | `GET …/patrol/sessions/{id}/reviewed-journal-lines` |
| PH-04 detail | Text RO | `GET …/patrol/findings/{id}` |
| PH-AUTH | Navigate | session / dang-nhap `next=` |
| Create/Edit write | — | **none** |

## T-* assignment (Dev)

| id | title | deps | DoD / AC | notes |
|----|-------|------|----------|-------|
| T-HUB | Wire hub nút Tuần kiểm | — | AC-G01 · giữ LOOKUP Sub · bỏ pending text · → `/cuc/tuan/tuan-kiem` | PH-HUB · twin PH-TWIN nếu hàng |
| T-MOUNT | Mount alias std → product | T-HUB | AC-G02 · `/web-rmms-ph-patrol-inspect` → `/cuc/tuan/tuan-kiem` · detail `/:id` | GAP-PH-ROUTE-ALIAS Dev |
| T-PICKER | Session picker Tuần kiểm | T-MOUNT | AC-G03 · GET sessions?patrolType=Tuần kiểm · chọn → sessionId | PH-01 · **cấm** findings trước session |
| T-LIST | Findings list Live RO | T-PICKER | AC-G04..G06 · GET findings?sessionId=&page&pageSize · row kind/status/km/hangMuc · empty+retry toast · **cấm** alert/mock | PH-02 · sessionId required |
| T-JOURNAL | Reviewed journal lines | T-PICKER | AC-G07 · GET sessions/{id}/reviewed-journal-lines RO | PH-03 |
| T-DETAIL | Finding detail RO | T-LIST | AC-G08 · GET findings/{id} · fields PatrolFindingDto RO | PH-04 · no write |
| T-AUTH | Auth gate next= | T-MOUNT | AC-G09 · chưa token → `/dang-nhap?next=/cuc/tuan/tuan-kiem` · giữ public `/cuc`+hotline | PH-AUTH · PH-PUBLIC |
| T-LABEL | Labels LOOKUP / useFormOptions | T-HUB | AC-G10 · web-rmms-activity · patrolInspect+Sub · cấm hardcode VN | hub + chrome |
| T-NEG | Negative / Leave | T-LIST | AC-G11..G14 · no invent PhPatrolInspect* · no write · no peer road · no Kind B · no findings-without-session · no bare old route | Leave PO/Design |
| T-PARITY | Prototype parity | T-DETAIL · T-JOURNAL | zones PH-00..PH-10 · phone ≤430 · reviewUrl parity | Design DES A–D |

## Leave (Dev must NOT)

- invent `PhPatrolInspect*` entity/API
- POST/PUT/DELETE findings/sessions P1
- ERP.* / Web BFF client
- findings list without sessionId
- peer road nút / bare `/tuan-kiem` from hub
- Kind B LinErpListFilterBar / GPS / map
- `alert()` / mock data when Live available

## Prior artifacts (abs)

- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/po/requirement.md`
- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/be/solution-discovery.md`
- compact prior: `handoff/data_analy-compact.md` · `po-compact.md` · `design-compact.md` · `sa-compact.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md` (Patrol row)

## Handoff next

- nextRole: `dev` · implement `specs/web-rmms-ph-patrol-inspect/implement/web-rmms-ph-patrol-inspect.md`
- e2eQa: queued → `/agent-qa*` only · **cấm** e2e ở Dev/TL
- compact: `handoff/team_lead-compact.md`

## Notes

- changeScope=`edit_page` (reject packet new_page+Asset)
- GAP-PH-DOMAIN-MAP / ROUTE-ALIAS / SESSION-ID = RESOLVED (carry Dev mount+picker)
- NOTE-PEER-ROAD · NOTE-OLD-ROUTE · NOTE-WRITE = Leave · NOTE-SCOPE CLOSED
- TZ=n/a · XCO=n/a · SHARE=tenant_keep · API mới=none · migration=skip
