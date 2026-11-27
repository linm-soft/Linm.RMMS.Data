# Dev — Implement — web-rmms-ph-plan-z2-sudden

> Status: **done** · 2026-11-14 · task `task_fe47dea8` · autoApprove ON  
> contentHash: `sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1`

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z2-sudden` |
| Title | Khu Quản lý đường bộ 2 — Sửa chữa đột xuất |
| Role | `dev` · `/agent-dev` |
| changeScope | `edit_page` · hub-focus stub |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| yarn build | **PASS** (webpack 5 · warnings size only) |
| dotnet build | **PASS** (sln · 0 err · no BE delta) |

## Summary

- Alias `/web-rmms-ph-plan-z2-sudden` → `Navigate` `/cuc/ke-hoach?focus=planZone2Sudden` (hub-focus)
- Hub `planZone2`×`planEmergency` giữ `data-placeholder=1` + Text RO «Chưa có màn hình.» · **cấm** Nav list `/khu-2/dot-xuat`
- Twin `/hoat-dong/ke-hoach` cùng `PlanHubPage` · focus query áp dụng
- Live HTTP / entity / migration / BFF invent: **none** P1
- E2E: **cấm** @ Dev · queued `/agent-qa*`

## Files touched (MFE)

| Path | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `planZone2`×`planEmergency` `data-zone`/`data-feature=web-rmms-ph-plan-z2-sudden`; `?focus=planZone2Sudden` open zone2 + scroll/`data-focus=1`; giữ placeholder |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z2-sudden` → `/cuc/ke-hoach?focus=planZone2Sudden` |
| `src/dev/devRoutes.ts` | Dev module PH plan-z2-sudden (hub / alias / focus / twin) |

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
| T-UI-HUB-01 | done | planZone2 accordion · planEmergency placeholder · cấm Nav |
| T-UI-MOUNT-01 | done | alias hub-focus + focus=planZone2Sudden |
| T-UI-PLACE-01 | done | data-placeholder=1 · Text RO giữ |
| T-UI-AUTH-01 | done | ActivityScreen guest → `/dang-nhap?next=` hub |
| T-UI-ALERT-01 | done | no fake alert / leave dirty N/A |
| T-UI-UX-01 | done | LOOKUP labels · scroll focus |
| T-UI-RESP-01 | done | phone hub layout preserved |
| T-UI-PROD-01 | done | yarn build PASS |
| T-PERM-01 | done | shell auth gate unchanged |
| T-BE-NONE-01 | done | no Live HTTP · Step 4b skip |
| T-QA-* | pending | queued e2e |

## Debt / GAP

- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate + focus=planZone2Sudden
- GAP-PH-META-ATTR — closed meta-only (`data-feature` + `data-focus`) · cấm Nav
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP → reopen when Live list
