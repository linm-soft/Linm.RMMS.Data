# Dev — Implement — web-rmms-ph-plan-z4-periodic

> Status: **done** · 2026-11-14 · task `task_2ab9f1da`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: hub-focus stub

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z4-periodic` |
| Title | Khu Quản lý đường bộ 4 — Sửa chữa định kỳ |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-NONE-01) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-periodic` |
| contentHash | `sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676` |

## Decisions (locked from TL/SA)

- P1 = hub placeholder only · **cấm** mount list `/khu-4/dinh-ky`
- Alias `/web-rmms-ph-plan-z4-periodic` → `Navigate` `/cuc/ke-hoach?focus=planZone4Periodic` (hub-focus)
- `planZone4` accordion open on focus · `planPeriodic` **giữ** `data-placeholder="1"` · **cấm** Nav list
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới
- Live HTTP / invent Zone4Periodic* / ERP.* : **none**
- Kind B list config / filterBar / UISCHEMA : **N/A** P1
- Siblings zone1/2/3 · zone4 routine/sudden · planInfo Out (không đụng scope)

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | `planZone4`×`planPeriodic` `data-zone`/`data-feature`; `?focus=planZone4Periodic` open zone4 + scroll/`data-focus=1`; giữ placeholder Text RO |
| `src/index.tsx` | Route alias `web-rmms-ph-plan-z4-periodic` → `/cuc/ke-hoach?focus=planZone4Periodic` |
| `src/dev/devRoutes.ts` | Dev catalog PH plan-z4-periodic (hub + alias + focus + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/ke-hoach` → `/dang-nhap?next=/cuc/ke-hoach` (+ focus query khi có)
- Twin hub `/hoat-dong/ke-hoach` cùng `PlanHubPage` · cùng placeholder `planZone4`×`planPeriodic`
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
| T-UI-HUB-01 | done | planZone4 accordion · planPeriodic placeholder · cấm Nav |
| T-UI-MOUNT-01 | done | alias hub-focus + focus=planZone4Periodic |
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
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate + focus=planZone4Periodic
- List Kind B / form parity — N/A until Live list epic
