# Dev — Implement — web-rmms-ph-plan-z4-sudden

> Status: **done** · 2026-11-14 · task `task_4d4f18b0` · autoApprove ON  
> contentHash: `sha256:3c044c9735c131f70c8183dab4567be3ec2211b102bbf40595b20e9d8e592b3e`

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z4-sudden` |
| Title | Khu Quản lý đường bộ 4 — Sửa chữa đột xuất |
| Role | `dev` · `/agent-dev` |
| changeScope | `edit_page` · hub-focus stub |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-sudden` |
| yarn build | **PASS** (webpack 5 · warnings size only) |
| dotnet build | **PASS** (sln · 0 err · no BE delta) |

## Summary

- Alias `/web-rmms-ph-plan-z4-sudden` → `Navigate` `/cuc/ke-hoach?focus=planZone4Sudden` (hub-focus)
- Hub `planZone4`×`planEmergency` giữ `data-placeholder=1` + Text RO «Chưa có màn hình.» · **cấm** Nav list `/khu-4/dot-xuat`
- Twin `/hoat-dong/ke-hoach` cùng `PlanHubPage` · focus query áp dụng
- Live HTTP / entity / migration / BFF invent: **none** P1
- E2E: **cấm** @ Dev · queued `/agent-qa*`

## Files touched (MFE)

| Path | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `planZone4`×`planEmergency` `data-zone`/`data-feature=web-rmms-ph-plan-z4-sudden`; `?focus=planZone4Sudden` open zone4 + scroll/`data-focus=1`; giữ placeholder |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z4-sudden` → `/cuc/ke-hoach?focus=planZone4Sudden` |
| `src/dev/devRoutes.ts` | Dev module PH plan-z4-sudden (hub / alias / focus / twin) |

## BE / Step 4b

- **T-BE-NONE-01 PASS** · no entity · no migration · no BFF invent · no Live bind
- DOMAIN-MAP ownership Maintenance **closed** @ SA · Live bind deferred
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
| T-01 | done | planZone4 accordion · planEmergency placeholder · cấm Nav |
| T-02 | done | alias hub-focus + focus=planZone4Sudden · meta data-feature/focus |
| T-03 | done | ActivityScreen guest → `/dang-nhap?next=` hub · /cuc+hotline keep |
| T-04 | done | no Live HTTP · Step 4b skip |
| T-QA-* | pending | queued e2e |

## Debt / GAP

- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate + focus=planZone4Sudden
- GAP-PH-META-ATTR — closed meta-only (`data-feature` + `data-focus`) · cấm Nav
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API → reopen when Live list
- GAP-PH-DOMAIN-MAP ownership closed · Live bind reopen when Live
