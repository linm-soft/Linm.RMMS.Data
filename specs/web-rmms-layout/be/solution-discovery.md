# SA — Solution — web-rmms-layout

> Status: **confirmed** · autoApprove ON · task `task_00ff304e` · 2026-11-14T03:45:00.000Z  
> **Cấm** ERP.* · **cấm** invent Layout CRUD · **cấm** Step 4b / migration / e2e / Write MFE ở role SA.

| | |
|--|--|
| Feature | `web-rmms-layout` |
| Title | Layout tờ home-support + layout-10-11 — edit `/cuc*` · `/hoat-dong*` hub/nav |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Full page phone hub/nav · phone ≤430 · N/A ERP Modal/Slideout Kind B · no master form |
| formType | hub/nav chrome (list pack · DES-GRID / LinErpListFilterBar **N/A**) |
| domain | **Notification** (`notification`) · layout chrome Auth cite · peers Gis/Incident/Asset · **cấm** invent Layout domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · product `/cuc*` · `/hoat-dong*` · alias `/web-rmms-layout` |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `http://localhost:5202` · prefix `mobile-bff/api/v1` · **cấm** Web BFF client |
| contentHash | `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |
| skillVersion | `2026.09.05.03` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC / nav chrome · no Excel import) |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-layout` → **Notification** / `notification` |
| Rationale | Same chrome pattern as `web-rmms-home` / `web-rmms-shell` / `web-rmms-cam-home`: Auth gate + optional profile · hub/nav sheets · **no** Layout domain CRUD |
| Cite peers | Gis (`/ban-do`) · Incident field-reflect (`/phan-anh`) · Asset hub (`/cuc/tai-san`) · Integration role-gate (`GET auth/profile`) · Patrol/NT deep **out** of inner cells |
| API folder | **no new** `Domains/Layout` · reuse Auth rewrite Mobile.Bff |
| **Cấm** | invent `api/v1/layout/*` · invent LayoutController · ERP.* · Web BFF as Mobile client base |

**DOMAIN-MAP row (applied):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-layout` | Notification | `notification` · Layout hub/nav Auth cite · peers Gis/Incident/Asset · MFE `Linm.Web.RMMS.Mobile` product `/cuc*` `/hoat-dong*` · alias `/web-rmms-layout` · **cấm** invent Layout CRUD · migration skip |

→ resolves **UNCLEAR-DOMAIN-MAP-LAYOUT**.

## 2. FormMode ↔ API

Layout **không** master Create/Edit/View form. Modes = door / hub / menu tờ / child placeholder / auth gate.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| LAY-00 / BANNER | header media/* | — | — | files under media · **cấm** JPEG tờ nền |
| LAY-M1 door.* | Button/Nav info/work/hot | — | `/cuc/*` doors | LOOKUP_STATIC labels |
| LAY-HUB hub.6 | 6 rows + sub | — | `/cuc/dbvn` · `/hoat-dong` children | **REMOVE** asset row on hub |
| LAY-ASSET | tiles + search placeholder | — | stay on `/cuc/tai-san*` | **cấm** deep `/tai-san/danh-sach` |
| LAY-MAP / info.map | Nav | — | menu tờ → `/ban-do` | cite Gis peer |
| LAY-M2 info.works | Nav | — | menu tờ → `/cuc/tai-san` | |
| LAY-M4 / hot.* | Link/Nav | — | `tel:` · mail → `/phan-anh` | cite Incident peer |
| LAY-PLAN…LAY-RPT | Accordion/Placeholder | — | — | đúng nhãn/sub · **cấm** deep `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · **cấm** map/reflect từ ô trong |
| auth.gate | Button | session / JWT | `/dang-nhap?next=/cuc/dbvn` | shell-owned login |
| profile.chip | Nav opt | `GET auth/profile` | cite `/web-rmms-role-gate` | optional Live |

### Live endpoints (HARD — real-data §B)

| Method | BFF path (client) | Downstream | Response bind | Status |
|--------|-------------------|------------|----------------|--------|
| — | session / JWT (shell) | Auth | guest vs staff gate | **Live** session |
| GET | `mobile-bff/api/v1/auth/profile` | Auth rewrite Mobile.Bff | optional profile.chip | **Live** opt |

### API-01: GET /api/v1/auth/profile (cite — no new)

| | |
|--|--|
| Purpose | Optional profile chip / role-gate cite on layout chrome |
| Permission | authenticated JWT |
| Tenant | X-Company-Id via BFF rewrite |
| Request | none (Bearer) |
| Response | profile DTO (displayName / roleCaps cite peer) |
| Errors | 401 → auth.gate |
| Form surfaces | profile.chip only |
| Field map | `profile.chip` → profile DTO · no persist |
| Context | `docs/context/features/web-rmms-layout.md` |
| Demo | **N/A** |
| data-import | **N/A** |
| Migration | **none** |
| gates.tz | n/a |
| gates.xco | n/a |
| gates.shared | n/a |

- Client base: `http://localhost:5202` + `mobile-bff/api/v1` — **không** gọi `web-bff` từ Mobile MFE.
- **API Mới:** none · **migration:** none · **entity mới:** none · **parent JSON:** none.
- Labels: `useFormOptions()` / LOOKUP_STATIC keys · **cấm** hardcode VN mới trên JSX.
- Filter bar / DES-GRID / reportToolbar: **N/A** phone hub.

## 3. BFF vs API

| Layer | Role for Layout |
|-------|-----------------|
| Mobile.Bff `:5202` | sole FE entry · rewrite `auth/*` |
| RMMS.Service.Api | Auth only for optional profile — **no Layout controller** |
| web-bff | cite only · **not** Mobile client base |
| Peer routes | Gis `/ban-do` · Incident `/phan-anh` · Asset `/cuc/tai-san` — navigate only |

Fail: 401 → auth.gate · profile hide/empty — **cấm** mock SSOT · **cấm** invent Layout API.

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | none |
| Persist / lines[] | N/A — no form write |
| Parent `*Json` | N/A — GAP-SA-JSON n/a |
| EF migration | **skip** |
| Step 4b | **skip** at SA · Dev not expected |

## 5. Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | no date field · no fromDate/toDate | /review-timezone-implement | hub/nav chrome only |
| XCO | **n/a** | no GET/{id} View owned by layout | /implement-view-cross-company | profile cite peer only |
| SHARE | **tenant_keep** | no entity | /implement-shared-table | no shared master |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_tenant` · `2026-11-14T03:45:00.000Z`

## 6. FE surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| LAY-* + BANNER | Layout owns · phone ≤430 · header media files |
| Hub | **six** rows · **REMOVE** asset row from `/hoat-dong` hub |
| Menu tờ | works→`/cuc/tai-san` · map→`/ban-do` · mail→`/phan-anh` |
| Inner child | placeholder only · GAP-LAY-INNER-DEEP → Dev |
| DES-GRID / LinErpListFilterBar | **N/A** |
| Out | `/trang-chu` · phan-quyen/time-line · invent CRUD · ERP.* |

## 7. Risks / open

| ID | Status |
|----|--------|
| UNCLEAR-DOMAIN-MAP-LAYOUT | **resolved** — DOMAIN-MAP row Notification |
| GAP-LAY-HUB-7 · GAP-LAY-MENU-WIRE · GAP-LAY-INNER-DEEP | **open → Dev** |
| UNCLEAR-CATALOG-PATH | **keep** tờ + CTX (LOOKUP_STATIC) |

## 8. Handoff → team_lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-layout` / `list` |
| phase_from / phase_to | sa → team_lead |
| STATUS | solution **confirmed** |
| FormMode↔API | nav-only + session · API-01 GET auth/profile opt |
| entity / migration | none / skip |
| TZ/XCO/SHARE | n/a · n/a · tenant_keep |
| BFF vs API | Mobile.Bff only · no Layout controller |
| Open | GAP-LAY-* → Dev · catalog keep tờ+CTX |
| next | `/agent-team-lead` · e2e queued `/agent-qa*` |
| APIs | **none new** · cite Auth + peer routes |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-layout` · `/ban-do` · `/phan-anh` |
| compact | `handoff/sa-compact.md` |

## Version meta

`skillVersion=2026.09.05.03` · `contentHash=sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` · `solution_confirm=approve` · `writtenAt=2026-11-14T03:45:00.000Z`
