# Implement — web-rmms-ph-patrol-road

> Status: **done** · role `dev` · `/agent-dev` · task `task_a7f62587`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T09:15:00.000Z`  
> contentHash: `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-road` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+Detail RO) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **wire-only** |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1/patrol/sessions*` · **cấm** invent PhPatrolRoad* / ERP.* / Web BFF |
| productRoute | `/cuc/tuan/tuan-duong` |
| twin | hub `/hoat-dong/tuan` · list `/hoat-dong/tuan/tuan-duong` |
| mfeStdRoute | `/web-rmms-ph-patrol-road` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| Auth | no token → `/dang-nhap?next=/cuc/tuan/tuan-duong` |

## Summary

Hub `patrolRoad`/`patrolRoadSub` (+ twin) bỏ placeholder → Live List(+Detail RO) `patrol/sessions?patrolType=Tuần đường`; alias mount; session gate; empty/error toast; **no** new BE entity/migration/endpoint; peer `patrolInspect` Leave placeholder; bare `/tuan-duong` Leave.

## Tasks done

| id | Result |
|----|--------|
| T-01 | PatrolActivity hub road `to` → product/twin list · **bỏ** pending · giữ Sub · LOOKUP `web-rmms-activity` |
| T-02 | Twin `/hoat-dong/tuan` + list `/hoat-dong/tuan/tuan-duong` · cùng page |
| T-03 | PH-01..05 search + ListRow code/route/status/date/user + pager · GET sessions Live |
| T-04 | PH-10 Text RO PatrolSessionDto · GET `{id}` · hide-null · **0** write |
| T-05 | `hasAccessToken` → `PATROL_ROAD_LOGIN` · public `/cuc`+hotline untouched |
| T-06 | Alias `/web-rmms-ph-patrol-road` → `/cuc/tuan/tuan-duong` · **GAP-PH-ROUTE-ALIAS** closed |
| T-07 | Leave peer inspect / bare old field routes · toast only · **0** `window.alert` |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhPatrolRoad/PatrolRoadListPage.tsx` | NEW — list RO Live |
| `src/pages/WebRmmsPhPatrolRoad/PatrolRoadDetailPage.tsx` | NEW — detail RO Live |
| `src/pages/WebRmmsPhPatrolRoad/paths.ts` | NEW — product/twin/alias/login |
| `src/pages/WebRmmsPhPatrolRoad/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhPatrolRoad/styles.module.css` | NEW — ≤430 |
| `src/pages/WebRmmsPhPatrolRoad/index.ts` | NEW barrel |
| `src/pages/WebRmmsActivity/PatrolActivityPage.tsx` | wire patrolRoad · remove placeholder |
| `src/pages/WebRmmsActivity/paths.ts` | patrolRoad product/twin paths |
| `src/index.tsx` | routes product + twin + alias |
| `src/dev/devRoutes.ts` | PH patrol-road group |
| `src/services/patrol/endpoint.ts` | **reuse** (no invent) |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-patrol-road` → Patrol `sessions` (already)  
- API mới / Entity / Migration / BFF invent: **none** (SA XCO=n/a · reuse PatrolSession)  
- Client: `patrolSessionsEndpoint.getList` / `getById` · `PATROL_TYPE_ROAD`  
- Verify: `dotnet build Linm.RMMS.WebService.sln` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `tuan-tuan-duong` · size warnings only) |
| BE `dotnet build` | **PASS** (pre-existing CS8604 warnings · 0 Error) |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA  
- Peer `patrolInspect` vẫn placeholder — Out (NOTE-PEER-INSPECT Leave)

## Notes — giờ ca 2026-11-27

- Thay job «đóng ca khi hết ngày» bằng giờ ca: `PatrolShiftRules` · `PatrolShiftAutoEndRunner` / `PatrolShiftAutoEndHostedService` (config `Patrol:ShiftAutoEndEnabled` / `ShiftAutoEndIntervalMinutes`=15 / `ShiftAutoEndGraceMinutes`=30). Chỉ Tuần đường, có tick, không tạm dừng, chưa giữ ca. Ca cũ không giờ ca không bao giờ tự kết.
- Migration `20261127160021_Schema_PatrolSessionShiftHours` (7 cột + index `IX_PatrolSessions_ShiftAutoEnd`). PUT trả 409 khi ca đã tự kết.
- FE: `src/pages/shared/shift/*` (ShiftPicker, ShiftCardStatus, shiftHours + test, useSessionShiftActions) · OpenPatrolPage · PatrolHubPage · PatrolDetailPage · StaffSessionsPanel.
- Verify: `dotnet test` 433/433 · `node --experimental-strip-types --test src/pages/shared/shift/shiftHours.test.ts` 12/12 · `yarn typecheck` · `yarn build` PASS. Plan + lệch prototype: `docs/plan/patrol-shift-hours/plan.md` · `docs/plan/patrol-shift-hours/ux-design.md` §8.

## Next

`/agent-qa*` · STATUS step 5 pending · roleOnly stop (**GAP-PKT-ROLE-01**)
