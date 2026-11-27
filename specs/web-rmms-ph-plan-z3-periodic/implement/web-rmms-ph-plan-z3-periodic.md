# Dev — Implement — web-rmms-ph-plan-z3-periodic

> Status: **done** · 2026-11-14 · task `task_011c2e9f`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: hub-focus stub

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z3-periodic` |
| Title | Khu Quản lý đường bộ 3 — Sửa chữa định kỳ |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-periodic` |
| contentHash | `sha256:9c151ffb28b7557ed76db2dbc28dce62e11194081ceafc80aadf426e539e8c76` |

## Decisions (locked from TL/SA)

- P1 = hub placeholder only · **cấm** mount list `/khu-3/dinh-ky`
- Alias `/web-rmms-ph-plan-z3-periodic` → `Navigate` `/cuc/ke-hoach?focus=planZone3Periodic` (hub-focus)
- `planZone3` accordion open on focus · `planPeriodic` **giữ** `data-placeholder="1"` · **cấm** Nav list
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới
- Live HTTP / invent Zone3Periodic* / ERP.* : **none**
- Kind B list config / filterBar / UISCHEMA : **N/A** P1
- Siblings zone1/2/4 · z3 routine/emergency · planInfo Out (không đụng scope)

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `planZone3`×`planPeriodic` `data-zone`/`data-feature`; `?focus=planZone3Periodic` open zone3 + scroll/`data-focus=1`; giữ placeholder Text RO |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z3-periodic` → `/cuc/ke-hoach?focus=planZone3Periodic` |
| `src/dev/devRoutes.ts` | Dev catalog PH plan-z3-periodic (hub + alias + focus + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/ke-hoach` → `/dang-nhap?next=/cuc/ke-hoach` (+ focus query khi có)
- Twin hub `/hoat-dong/ke-hoach` cùng `PlanHubPage` · cùng placeholder `planZone3`×`planPeriodic`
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
| T-UI-HUB-01 | done | planZone3 accordion · planPeriodic placeholder · cấm Nav |
| T-UI-MOUNT-01 | done | alias hub-focus + focus=planZone3Periodic |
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
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate + focus=planZone3Periodic
- List Kind B / form parity — N/A until Live list epic
