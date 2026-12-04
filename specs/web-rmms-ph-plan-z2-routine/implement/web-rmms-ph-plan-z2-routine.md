# Dev — Implement — web-rmms-ph-plan-z2-routine

> Status: **done** · 2026-11-14 · task `task_3e04f393`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: hub-focus stub

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z2-routine` |
| Title | Khu Quản lý đường bộ 2 — Bảo dưỡng thường xuyên |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-routine` |
| contentHash | `sha256:a5a4bf4a29f9f0e2feb670392823bcaf3a660dc0da9a3a28df66dc7089059d8f` |

## Decisions (locked from TL/SA)

- P1 = hub placeholder only · **cấm** mount list `/khu-2/bao-duong`
- Alias `/web-rmms-ph-plan-z2-routine` → `Navigate` `/cuc/ke-hoach?focus=planZone2Routine` (hub-focus)
- `planZone2` accordion open on focus · `planRoutine` **giữ** `data-placeholder="1"` · **cấm** Nav list
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới
- Live HTTP / invent Zone2Routine* / ERP.* : **none**
- Kind B list config / filterBar / UISCHEMA : **N/A** P1
- Siblings zone1/3/4 · periodic/emergency · planInfo Out (không đụng)

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `planZone2`×`planRoutine` `data-zone`/`data-feature`; `?focus=planZone2Routine` open zone2 + scroll/`data-focus=1`; giữ placeholder Text RO |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z2-routine` → `/cuc/ke-hoach?focus=planZone2Routine` |
| `src/dev/devRoutes.ts` | Dev catalog PH plan-z2-routine (hub + alias + focus + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/ke-hoach` → `/dang-nhap?next=/cuc/ke-hoach` (+ focus query khi có)
- Twin hub `/hoat-dong/ke-hoach` cùng `PlanHubPage` · cùng placeholder `planZone2`×`planRoutine`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- Public keep: `/cuc` + `/cuc/duong-day-nong` không đụng

## BE / API

- **T-BE-NONE-01 PASS** · no entity · no migration · no BFF invent · no Live bind
- Cite-only (not bound): `GET maintenance/work-orders` · `integration/departments|org-units`
- DOMAIN-MAP provisional Maintenance · GAP reopen when Live
- Step 4b / database-migration / new-endpoint: **SKIP** (SA/TL · no HTTP P1)

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-UI-HUB-01 | done | planZone2 accordion · planRoutine placeholder · cấm Nav |
| T-UI-MOUNT-01 | done | alias hub-focus + focus=planZone2Routine |
| T-UI-PLACE-01 | done | Text RO «Chưa có màn hình.» |
| T-UI-AUTH-01 | done | next=hub |
| T-UI-ALERT-01 | done | no native alert |
| T-UI-UX-01 | done | phone hub |
| T-UI-RESP-01 | done | ≤430 frame |
| T-UI-PROD-01 | done | no Dev badge |
| T-PERM-01 | done | session gate ActivityScreen |
| T-BE-NONE-01 | done | no Live HTTP · Step 4b skip |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API / DOMAIN-MAP — deferred Live
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate + focus=planZone2Routine
- List Kind B / form parity — N/A until Live list epic
