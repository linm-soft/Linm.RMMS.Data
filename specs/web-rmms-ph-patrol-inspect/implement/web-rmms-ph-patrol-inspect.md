# Implement — web-rmms-ph-patrol-inspect

> Status: **done** · role `dev` · `/agent-dev` · task `task_99c34bf0`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T09:45:00.000Z`  
> contentHash: `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-inspect` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+Detail RO) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **wire-only** |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1/patrol/*` · **cấm** invent PhPatrolInspect* / ERP.* / Web BFF |
| productRoute | `/cuc/tuan/tuan-kiem` |
| twin | hub `/hoat-dong/tuan` · list `/hoat-dong/tuan/tuan-kiem` |
| mfeStdRoute | `/web-rmms-ph-patrol-inspect` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| Auth | no token → `/dang-nhap?next=/cuc/tuan/tuan-kiem` |

## Summary

Hub `patrolInspect`/`patrolInspectSub` (+ twin) bỏ placeholder → Live picker `sessions?patrolType=Tuần kiểm` → findings + reviewed-journal-lines + finding detail RO; alias mount; sessionId required; empty/error toast; **no** new BE entity/migration/endpoint; bare `/tuan-kiem` Leave từ hub; write Out.

## Tasks done

| id | Result |
|----|--------|
| T-HUB | PatrolActivity hub inspect `to` → product/twin list · **bỏ** pending · giữ Sub · LOOKUP `web-rmms-activity` |
| T-MOUNT | Alias `/web-rmms-ph-patrol-inspect` → `/cuc/tuan/tuan-kiem` · detail `/:id` · twin list · **GAP-PH-ROUTE-ALIAS** closed |
| T-PICKER | PH-01 Select sessions `PATROL_TYPE_INSPECT` · sessionId required trước findings |
| T-LIST | PH-02 findings Live RO + pager · row kind/status/km/hangMuc/dueAt · empty+retry toast · **0** alert/mock |
| T-JOURNAL | PH-03 GET `sessions/{id}/reviewed-journal-lines` RO |
| T-DETAIL | PH-10 GET findings/{id} PatrolFindingDto RO · hide-null · **0** write |
| T-AUTH | `hasAccessToken` → `PATROL_INSPECT_LOGIN` · public `/cuc`+hotline untouched |
| T-LABEL | LOOKUP_STATIC `patrolInspect`+Sub + page keys · useFormOptions |
| T-NEG | no invent PhPatrolInspect* · no write · no findings-without-session · no Kind B · no bare old from hub |
| T-PARITY | zones PH-00..PH-10 · phone ≤430 · mirror prototype list/picker/journal/detail |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhPatrolInspect/PatrolInspectListPage.tsx` | NEW — picker + findings + journal RO Live |
| `src/pages/WebRmmsPhPatrolInspect/PatrolInspectDetailPage.tsx` | NEW — finding detail RO Live |
| `src/pages/WebRmmsPhPatrolInspect/paths.ts` | NEW — product/twin/alias/login |
| `src/pages/WebRmmsPhPatrolInspect/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhPatrolInspect/styles.module.css` | NEW — ≤430 |
| `src/pages/WebRmmsPhPatrolInspect/index.ts` | NEW barrel |
| `src/pages/WebRmmsActivity/PatrolActivityPage.tsx` | wire patrolInspect · remove placeholder |
| `src/pages/WebRmmsActivity/paths.ts` | patrolInspect product/twin paths |
| `src/index.tsx` | routes product + twin + alias |
| `src/dev/devRoutes.ts` | PH patrol-inspect group |
| `src/services/patrol/endpoint.ts` | **reuse** (no invent) |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-patrol-inspect` → Patrol findings + sessions picker + reviewed-journal-lines (**already**)
- API mới / Entity / Migration / BFF invent: **none** (SA · migration skip)
- Client: `patrolSessionsEndpoint.getList` / `getReviewedJournalLines` · `patrolFindingsEndpoint.getList` / `getById` · `PATROL_TYPE_INSPECT`
- Verify: `dotnet build Linm.RMMS.WebService.sln` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `tuan-tuan-kiem` · size warnings only) |
| BE `dotnet build` | **PASS** (pre-existing CS8604 warnings · 0 Error) |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA  
- Optional list search = client filter trên page hiện tại (BE FindingListQuery không có `search`)

## Notes — giờ ca 2026-11-27

- Mở đợt: khối «Chọn ca» (`ShiftPicker showAutoEnd=false`, gửi `autoEndEnabled=false`). Hub + chi tiết: giờ ca, đỏ khi quá giờ, không tự kết, Kết ca → wizard ký sổ như cũ. SSOT `docs/plan/patrol-shift-hours/ux-design.md`.
- Verify: `yarn typecheck` · `yarn build` PASS.

## Next

`/agent-qa*` · STATUS step 5 pending · roleOnly stop (**GAP-PKT-ROLE-01**)
