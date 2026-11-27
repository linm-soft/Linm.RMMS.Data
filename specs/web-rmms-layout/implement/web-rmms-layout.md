# Implement — web-rmms-layout

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` |
| role | `dev` · `/agent-dev` |
| status | `done` |
| packKind | `list` (phone hub/nav · Kind B **N/A**) |
| changeScope | `edit_page` |
| formPattern | Full page phone hub/nav · Modal/Slideout Kind B **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-layout` |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Notification · **cấm ERP.*** |
| BFF | Mobile.Bff `:5202` `mobile-bff/api/v1/**` · auth/profile cite only |
| contentHash | `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| updatedAt | `2026-11-14T04:10:00.000Z` |
| taskId | `task_7355a54c` |
| demo | **N/A** |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở Dev |

## Build

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (size-limit WARN only) |
| MFE `yarn typecheck` | **PASS** (fix pre-existing `waveSurface.test.ts` `.ts` import) |
| BE `dotnet build` WebService Release | **PASS** (3× CS8604 pre-existing · 0 error) |
| Mobile.Bff Release | **PASS** |
| migration / Step 4b | **none** (SA — API mới=none · entity skip) |
| Kind B / ui-schema / filter-bar | **N/A** (phone hub) |

## Screens wired

| id | Route / zone | Notes |
|----|--------------|-------|
| LAY-M1 | `/cuc` | door info/work/hot · LOOKUP_STATIC |
| LAY-M2 | `/cuc/thong-tin` | works→`/cuc/tai-san` · map→`/ban-do` |
| LAY-HUB | `/cuc/dbvn` · `/hoat-dong` · alias `/web-rmms-layout` | **6 rows** · **REMOVED** asset row · **GAP-LAY-HUB-7** closed |
| LAY-ASSET | `/cuc/tai-san` · `/hoat-dong/tai-san` | 6 tiles + search · placeholder only |
| LAY-M4 | `/cuc/duong-day-nong` | mail→`/phan-anh` · **GAP-LAY-MENU-WIRE** closed |
| LAY-PLAN…RPT | `/cuc|hoat-dong/{ke-hoach,tuan,…}` | chrome + nhãn/sub · inner placeholder · **GAP-LAY-INNER-DEEP** closed |
| auth.gate | `/dang-nhap?next=/cuc/dbvn` | guest hub → login |
| BANNER / media | `media/*` hq jpg | **cấm** JPEG tờ nền |

## APIs wired (Live cite)

| Method · Path | UI |
|---------------|-----|
| session / login | auth.gate · guest Navigate |
| `GET …/auth/profile` | optional profile.chip (CucHome viewChip cite) |
| Layout CRUD | **none** |

## Files (FE)

- `src/pages/WebRmmsActivity/ActivityHomePage.tsx` — hub=6 · no asset row
- `src/pages/WebRmmsActivity/HubCards.tsx` — guest next `/cuc/dbvn` · `data-feature=web-rmms-layout`
- `src/pages/WebRmmsActivity/paths.ts` — strip deep list/map paths
- `src/pages/WebRmmsActivity/*HubPage.tsx` · Patrol/Asset — `data-zone` LAY-* · placeholder
- `src/pages/WebRmmsCucPublic/InfoHubPage.tsx` · HotlinePage.tsx — menu map/mail wire
- `src/pages/WebRmmsCuc/CucHomePage.tsx` · PublicHomePage.tsx — zones
- `src/index.tsx` — alias `/web-rmms-layout` → `/cuc/dbvn`
- `src/pages/WebRmmsShell/waveSurface.test.ts` — typecheck import fix

## BE Step 4b

- DOMAIN-MAP `web-rmms-layout` → Notification/`notification` (cite · no change)
- **no** new controller / entity / migration / BFF endpoint
- peers Gis/Incident/Asset = navigate only

## Tasks

| id | status |
|----|--------|
| T-UI-DOOR/HUB/MENU/ASSET/INNER/MEDIA/AUTH/ALERT/UX/RESP/PROD · T-PERM-01 | **done** |
| T-QA-LAY/TYP/TAB | pending · queued `/agent-qa*` |
| N/A | LIST · FILTER · CFG · FORM · ACT · LEAVE-dirty · BE-CRUD · UISCHEMA · QA-CRUD/FILTER |

## Debt

- UNCLEAR-CATALOG-PATH keep tờ+CTX (no invent catalog path)
- OMS `useFormOptions` + LOOKUP_STATIC until catalog seed
- profile.chip optional — soft when no role pick

## Notes

- 2026-11-14: thẻ Giám sát trên hub, opacity nền `0.72`, content hai thẻ tới `/giam-sat/tuan-duong` và `/giam-sat/tuan-kiem` (cặp `/cuc` và `/hoat-dong`). Mỗi màn một `filterScope`.

## Next

`/agent-qa*` · roleOnly stop (**GAP-PKT-ROLE-01**) · e2eQa=ON

## QA verdict

| Field | Value |
|-------|-------|
| taskId | `task_d09a28fb` |
| verdict | **FAIL** |
| at | `2026-11-14T04:15:00.000Z` |
| method | e2e runtime · std `:9301` + docker + Mobile.Bff `:5202` |
| P0 | GAP-QA-E2E-BLANK-01 · GAP-QA-FEAT-01 · GAP-QA-ENDUSER-01 · GAP-QA-DESIGN-01 · GAP-QA-TITLE-01 · GAP-QA-AUTH-NEXT-01 |
| note | Sau login, `/web-rmms-layout` + `/cuc/dbvn` → `/m/tuan-duong` · `next=` ignored · `/cuc` doors OK |
| action | `qa_fail_rollback` · Dev viết `qa_fix_plan` trước sửa · **cấm** QA silent fix |
| artifacts | `qa/scenarios.md` · `handoff/qa-compact.md` · `qa/screens/{S0,S1,QA-20}.png` |
