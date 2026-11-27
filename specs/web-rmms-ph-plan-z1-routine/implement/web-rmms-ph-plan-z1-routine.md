# Dev — Implement — web-rmms-ph-plan-z1-routine

> Status: **done** · 2026-11-14 · task `task_00b67608`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: hub-focus stub

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z1-routine` |
| Title | Khu Quản lý đường bộ 1 — Bảo dưỡng thường xuyên |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z1-routine` |
| contentHash | `sha256:a10ee507a56d3bb47486f5cc7f76d73baf2c7ef7c55f67d10f0f6b8fb2f12aba` |

## Decisions (locked from TL/SA)

- P1 = hub placeholder only · **cấm** mount list `/khu-1/bao-duong`
- Alias `/web-rmms-ph-plan-z1-routine` → `Navigate` `/cuc/ke-hoach` (hub-focus)
- `planZone1` accordion default-open · `planRoutine` **giữ** `data-placeholder="1"` · **cấm** Nav list
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới
- Live HTTP / invent Zone1Routine* / ERP.* : **none**
- Kind B list config / filterBar / UISCHEMA : **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `data-field`/`data-zone`/`data-feature` trên planZone1 + planRoutine; giữ placeholder Text RO |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z1-routine` → `/cuc/ke-hoach` |
| `src/dev/devRoutes.ts` | Dev catalog PH plan-z1-routine (hub + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/ke-hoach` → `/dang-nhap?next=/cuc/ke-hoach`
- Twin hub `/hoat-dong/ke-hoach` cùng `PlanHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature

## BE / API

- **T-BE-NONE-01 PASS** · no entity · no migration · no BFF invent · no Live bind
- Cite-only (not bound): `GET maintenance/work-orders` · `integration/departments|org-units`
- DOMAIN-MAP provisional Maintenance · GAP reopen when Live

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-UI-HUB-01 | done | placeholder · cấm Nav |
| T-UI-MOUNT-01 | done | alias hub-focus |
| T-UI-PLACE-01 | done | Text RO «Chưa có màn hình.» |
| T-UI-AUTH-01 | done | next=hub |
| T-UI-ALERT-01 | done | no native alert |
| T-UI-UX-01 | done | phone hub |
| T-UI-RESP-01 | done | ≤430 frame |
| T-UI-PROD-01 | done | no Dev badge |
| T-PERM-01 | done | session gate ActivityScreen |
| T-BE-NONE-01 | done | no Live HTTP |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP — deferred Live
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
