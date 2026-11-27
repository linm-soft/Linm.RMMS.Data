# Team lead — Task — web-rmms-layout

> Status: **confirmed** · `task_6629d6e4` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T03:50:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009`

| | |
|--|--|
| Feature | `web-rmms-layout` |
| Title | Tờ home-support / layout-10-11 — khớp hub·menu·placeholder phone |
| Role | `team_lead` |
| packKind | `list` (STATUS) · **surface = phone hub/nav** — **không** Kind B catalog CRUD |
| changeScope | `edit_page` |
| formPattern | Full page phone hub/nav · Kind B Modal/Slideout **N/A** |
| formType pack | Hub/layout variant · §2a Kind B list T-* = **N/A** (Grid AC / filterBar / CRUD = N/A — PO·Design·SA) |
| demo | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · domain Notification · **cấm ERP.*** · **cấm Web BFF** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-layout` · `/ban-do` · `/phan-anh` |

## route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A (keep) | `/web-rmms-layout` | **selected** — alias mfeStd · product = `/cuc*` · `/hoat-dong*` |
| B | (không đổi product) | — |
| C custom | — | không |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-layout` | mfeStdRoute / mfeStdUrl |
| door | `/cuc` | LAY-M1 |
| info | `/cuc/thong-tin` | LAY-M2 |
| hub | `/cuc/dbvn` · `/hoat-dong` | LAY-HUB · **6 rows** |
| asset | `/cuc/tai-san` | LAY-ASSET · menu tờ works |
| hot | `/cuc/duong-day-nong` | LAY-M4 |
| map | `/ban-do` | peer · menu tờ |
| mail | `/phan-anh` | peer · menu tờ |
| children | `/cuc/...` plan·tuan·nt·storm·atgt·rpt | placeholder chrome |

**Cấm** invent product route · **cấm** deep `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` từ ô trong child · **cấm** `/trang-chu` · invent CRUD.

## PackKind N/A (Kind B §2a — ghi rõ, không stub)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-LIST-01 · T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | DES-GRID / LinErpListFilterBar **N/A** (phone hub) |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / CRUD Layout |
| T-UI-LEAVE-01 dirty | **N/A** | không dirty form · errors = `useAlert`/`Modal` · **cấm** `window.alert`/`confirm` |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 | **N/A** | API mới = none · entity/migration = skip |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 | **N/A** | không list CRUD / filter bar |
| T-UI-RPT-* · T-UI-MAP-01 (implement) · T-UI-AI-* · T-UI-CAM-* | **N/A** | không report/map/ai/camera surface trên feature này (menu chỉ **wire** peer) |
| list-form-quality-gates LKP/FIELD | **N/A** | không form fields |
| T-UI-PROD-01 · T-UI-UX-01 · T-UI-RESP-01 | **ACTIVE** | end-user chrome + phone ≤430 |

## Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-DOOR-01 | Dev | — | `/agent-dev` | LAY-00/M1: door info/work/hot → `/cuc` đúng nhãn LOOKUP_STATIC |
| T-UI-HUB-01 | Dev | T-UI-DOOR-01 | `/agent-dev` | LAY-HUB: **đúng 6** rows plan…report+sub · **REMOVE** asset row trên `/hoat-dong` · **GAP-LAY-HUB-7** closed |
| T-UI-MENU-01 | Dev | T-UI-HUB-01 | `/agent-dev` | Menu tờ: works→`/cuc/tai-san` · map→`/ban-do` · mail→`/phan-anh` · M2/M4 đúng · **GAP-LAY-MENU-WIRE** closed |
| T-UI-ASSET-01 | Dev | T-UI-MENU-01 | `/agent-dev` | LAY-ASSET: 6 tiles + search · **placeholder** · **cấm** deep list |
| T-UI-INNER-01 | Dev | T-UI-ASSET-01 | `/agent-dev` | LAY-PLAN/PAT/NT/STORM/ATGT/RPT: chrome+nhãn/sub đúng · inner **placeholder only** · **cấm** deep list/map/reflect từ ô trong · **GAP-LAY-INNER-DEEP** closed |
| T-UI-MEDIA-01 | Dev | — | `/agent-dev` | Header `media/*` files · **cấm** JPEG tờ nền · sheets cite `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | auth.gate login · `next=/cuc/dbvn` · profile.chip optional GET `auth/profile` (cite) |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → `useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-HUB-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone hub Full page · **cấm** Kind B list shell giả |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) · **không** shrink desktop ERP shell |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI |
| T-PERM-01 | Dev | — | `/agent-dev` | Session gate đủ cho `/cuc*` · `/hoat-dong*` · **không** invent Layout permission CRUD |
| T-QA-LAY-01 | QA | Dev PASS | `/agent-qa` | Live `mfeStdUrl`: hub=6 · menu wire · inner ph · media · auth next · PNG zones LAY-* · e2eQa queued |
| T-QA-TYP-01 | QA | T-QA-LAY-01 | `/agent-qa` | Label/type phone hub theo `typography-analy-qa` (layout chrome) |
| T-QA-TAB-01 | QA | T-QA-LAY-01 | `/agent-qa` | Tab/focus order door→hub→menu (no trap) |

## ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / login · optional profile | fork auth |
| Nav/chrome | Existing MFE phone shell · peer pages `/ban-do` `/phan-anh` | invent Layout CRUD API · ERP.* client · Web BFF |
| Labels | `useFormOptions()` / LOOKUP_STATIC | hardcode lệch tờ |
| Alerts | `useAlert` / Modal | `window.alert`/`confirm` |
| Grid/filter/pager | **không dùng** | clone Kind B list |

## implement.wire

1. Edit existing routes under `/cuc*` · `/hoat-dong*` · alias `/web-rmms-layout` → same hub entry.  
2. Hub data = static nav config (6 items + sub) — **no** Layout list API.  
3. Menu tờ handlers → product routes (asset/map/mail).  
4. Child hubs = placeholder views (title/sub only).  
5. BFF: Mobile.Bff `:5202` `mobile-bff/api/v1` chỉ cho auth/profile cite — **cấm** Web BFF.  
6. Domain cite: Notification (SA) · peers Gis/Incident/Asset **chỉ navigate**.

## implement.state

- Route state: current door/hub/child · query `next` on auth.  
- **Không** form dirty store · **không** grid selection/ui-schema.  
- Optional profile chip from GET auth/profile.

## implement.init_data

- **N/A** dropdown Layout — labels từ LOOKUP_STATIC / existing options helpers only.

## Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones · control-hint · sa FormMode↔API (nav-only)  
- **Cấm** `/erp-filter-form` · `tl-grid-task-template` (N/A) · ERP.*  

## Open → Dev

- GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP  
- UNCLEAR-CATALOG-PATH — keep tờ+CTX (không invent catalog path)

## Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-layout-real-data.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/STATUS.md`

## Next

- `/agent-dev` · implement/`web-rmms-layout.md` · e2e **chỉ** `/agent-qa*`
