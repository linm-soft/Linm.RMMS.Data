# Design — web-rmms-ph-plan-info

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-info` |
| title | Thông tin chung |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_9dde4dde`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone **AC-L1…L6** PASS · Leave **AC-LV*** PASS |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| mfeStdRoute | `/web-rmms-ph-plan-info` (alias review) · product = `/cuc/ke-hoach/thong-tin` |
| productRoute | `/cuc/ke-hoach/thong-tin` |
| twinHub | `/hoat-dong/ke-hoach` · twin list `/hoat-dong/ke-hoach/thong-tin` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Maintenance `work-orders` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-plan-info-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md` · §A+§B PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T00:20:00.000Z` |
| taskId | `task_9dde4dde` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PlanInfo* controller/DTO · POST/PUT/DELETE P1 · `workType=` trên slug · mock list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · wire sibling placeholders · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-plan-info.md` | feature CTX · hash `d1c32dd7…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-plan-info-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live RO |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | PlanHub `/cuc/ke-hoach` (+ twin `/hoat-dong/ke-hoach`) · hàng `planInfo` · LOOKUP `planInfo` · **bỏ** `placeholder` · Nav → list |
| List | Single search box · ListRow WorkOrderDto fields · pager · **cấm** ERP filter bar · **cấm** `workType=` |
| Detail | RO full DTO · back → list · **không** edit / progress write |
| Leave | **N/A** dirty (RO) · errors = toast/`useAlert` · **cấm** native alert |
| GPS / Map | **không** |
| Out | zone/routine/periodic/emergency · write CRUD · invent PlanInfo* |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/ke-hoach` | hub row `planInfo` | copy LOOKUP · **bỏ** placeholder · → `/cuc/ke-hoach/thong-tin` |
| **PH-HUB-TWIN** | `/hoat-dong/ke-hoach` | cùng PlanHubPage | cùng 1 nút → twin list |
| **PH-LIST** | `/cuc/ke-hoach/thong-tin` | product list | alias `/web-rmms-ph-plan-info` |
| **PH-LIST-TWIN** | `/hoat-dong/ke-hoach/thong-tin` | cùng list component | same bind |
| **PH-01** | list top | topbar | back → hub · title = LOOKUP `planInfo` |
| **PH-02** | list search | Text/Search | query `search` · reload GET |
| **PH-03** | list body | ListRow + pager | Code · Title · RouteName · WorkType · Status · DueAt · ProgressPercent · `page`/`pageSize` |
| **PH-04** | empty/error | Empty + Button | empty LOOKUP · toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/…/thong-tin/:id` |
| **PH-10** | `/…/thong-tin/:id` | Detail RO | Text RO DTO · back → list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=` list path (cuc hoặc twin) |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/ke-hoach) planInfo [LOOKUP · no placeholder]
  → auth? PH-AUTH (/dang-nhap?next=/cuc/ke-hoach/thong-tin)
  → PH-LIST / PH-01/02/03 Live search/list RO (no workType=)
      → empty/error PH-04 toast retry
      → row tap PH-05 → PH-10 detail RO
PH-HUB-TWIN (/hoat-dong/ke-hoach) cùng 1 nút → PH-LIST-TWIN
PH-PUBLIC (/cuc · /cuc/duong-day-nong) giữ mở
siblings zone/routine/periodic/emergency — Out
std alias /web-rmms-ph-plan-info → product /cuc/ke-hoach/thong-tin (GAP-PH-ROUTE-ALIAS Design chốt)
```

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.planInfo | Button/Nav | LOOKUP `planInfo` · → list · **cấm** giữ placeholder |
| hub.placeholder | — | **remove** on wired row only |

### B — List (PH-01…PH-05 · PH-LIST · TWIN)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → hub path |
| pageTitle | Text RO | copy `planInfo` |
| search | Text/Search | server `search` · single box |
| list.code/title/routeName/workType/status/dueAt/progress | Text RO / Badge / Date | WorkOrderDto · **không** filter workType query |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | DTO fields RO |
| detail.back | Button/Nav | → list |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=<list-path>` |
| public.keep | — | `/cuc` + hotline **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | **cấm** hardcode VN mới |
| hub.planInfo | route list product (+ twin) | bỏ placeholder hàng đó |
| list.search / rows | `GET mobile-bff/api/v1/maintenance/work-orders` | Live · **cấm** `workType=` · **cấm** mock SSOT |
| detail.* | `GET …/maintenance/work-orders/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 · **cấm** invent PlanInfo* |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-01…05 · PH-10 · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** (AC-L1…L6 phone) |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-plan-info` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
PH-HUB/TWIN: planInfo row · no placeholder · tap → list
PH-LIST/01/02/03: topbar back · search · ListRow Code/Title/Route/WorkType/Status/Due/Progress · pager
PH-04: empty + retry toast (no alert)
PH-05/10: row → detail RO · back list
PH-AUTH: login next= list path
PH-PUBLIC: keep /cuc + hotline
alias: /web-rmms-ph-plan-info → /cuc/ke-hoach/thong-tin
```

## 6. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-ROUTE-ALIAS | std alias `/web-rmms-ph-plan-info` → product `/cuc/ke-hoach/thong-tin` (deep-link / mount song song OK) · twin list cùng component | Dev mount |
| GAP-PH-DOMAIN-MAP | cite Maintenance `work-orders` · **cấm** invent controller | SA row |
| NOTE-SIBLING | Out · **cấm** đụng placeholder khác | CLOSED |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 7. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · real_view_parity v1 · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T00:20:00.000Z` · `changeScope=edit_page` · `design_confirm=approve`
