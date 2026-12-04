# Dev — Implement — web-rmms-ph-plan-z3-sudden

> Status: **done** · 2026-11-14 · task `task_4a645df4` · autoApprove ON  
> contentHash: `sha256:787be66858da7f14aa9300922f9196c22180d1364231dc797063bd6167b9ee45`

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z3-sudden` |
| Title | Khu Quản lý đường bộ 3 — Sửa chữa đột xuất |
| Role | `dev` · `/agent-dev` |
| changeScope | `edit_page` · hub-focus stub |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-sudden` |
| yarn build | **PASS** (webpack 5 · warnings size only) |
| dotnet build | **PASS** (sln · 0 err · no BE delta) |

## Summary

- Alias `/web-rmms-ph-plan-z3-sudden` → `Navigate` `/cuc/ke-hoach?focus=planZone3Sudden` (hub-focus)
- Hub `planZone3`×`planEmergency` giữ `data-placeholder=1` + Text RO «Chưa có màn hình.» · **cấm** Nav list `/khu-3/dot-xuat`
- Twin `/hoat-dong/ke-hoach` cùng `PlanHubPage` · focus query áp dụng
- Live HTTP / entity / migration / BFF invent: **none** P1
- E2E: **cấm** @ Dev · queued `/agent-qa*`

## Files touched (MFE)

| Path | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `planZone3`×`planEmergency` `data-zone`/`data-feature=web-rmms-ph-plan-z3-sudden`; `?focus=planZone3Sudden` open zone3 + scroll/`data-focus=1`; giữ placeholder |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z3-sudden` → `/cuc/ke-hoach?focus=planZone3Sudden` |
| `src/dev/devRoutes.ts` | Dev module PH plan-z3-sudden (hub / alias / focus / twin) |

## BE / Step 4b

- **T-BE-NONE-01 PASS** · no entity · no migration · no BFF invent · no Live bind
- DOMAIN-MAP provisional Maintenance · GAP-PH-DOMAIN-MAP open until Live
- Cite only (not bound): `GET maintenance/work-orders` · `integration/departments|org-units`
- `dotnet build Linm.RMMS.WebService.sln` **PASS** (align check · no code change)

## Verify

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** |
| BE `dotnet build` | **PASS** (no BE delta) |
| Kind B list/form | **N/A** P1 |
| E2E / start:std | **cấm** @ Dev |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | planZone3 accordion · planEmergency placeholder · cấm Nav |
| T-02 | done | alias hub-focus + focus=planZone3Sudden · meta data-feature/focus |
| T-03 | done | ActivityScreen guest → `/dang-nhap?next=` hub · /cuc+hotline keep |
| T-04 | done | no Live HTTP · Step 4b skip |
| T-QA-* | pending | queued e2e |

## Debt / GAP

- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate + focus=planZone3Sudden
- GAP-PH-META-ATTR — closed meta-only (`data-feature` + `data-focus`) · cấm Nav
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → reopen when Live list
