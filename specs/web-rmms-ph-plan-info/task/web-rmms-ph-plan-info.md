# Team lead — Task — web-rmms-ph-plan-info

> Status: **confirmed** · `task_204a3daf` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T00:35:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55`

| | |
|--|--|
| Feature | `web-rmms-ph-plan-info` |
| Title | PH plan-info — Thông tin chung (Kế hoạch) · List(+Detail RO) phone |
| Role | `team_lead` · `/agent-team-lead` |
| packKind | `list` · **surface = phone List(+Detail RO)** — **≠** Kind B Modal/Slideout |
| changeScope | `edit_page` · **cấm** `new_page`+Asset · 1 nút hub `planInfo` only |
| formPattern | Mobile ≤430 · List(+Detail RO) · no write P1 |
| formType pack | Phone list RO · §2a Kind B Grid/filter/CRUD T-* = **N/A** |
| DES-GRID / LinErpListFilterBar | **N/A** phone · AC-L1…L6 |
| demo | **N/A** · hash skip · **cấm** re-scan |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · Maintenance `work-orders` · **cấm ERP.*** · **cấm Web BFF** · **cấm invent PlanInfo*** · **cấm** `workType=` query |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| mfeStdRoute | alias `/web-rmms-ph-plan-info` |
| productRoute | `/cuc/ke-hoach/thong-tin` |
| twinHub / twinList | `/hoat-dong/ke-hoach` · `/hoat-dong/ke-hoach/thong-tin` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở team_lead |
| `devSlash` | `/agent-dev` |
| entity/migration | **reuse WorkOrder** · **none** · Step 4b **skip** |
| TZ / XCO / SHARE | required / get_only / tenant_keep |
| taskId | `task_204a3daf` |
| versionGate | `ok` |

**Cấm:** implement code ở TL · ERP.* · invent `PlanInfo*` · invent product route · POST/PUT/DELETE P1 · `workType=` filter · native `alert` · yarn build/e2e/start:std · Step 4b · Web BFF · zone siblings (routine/periodic/emergency).

## 0. Priors (compact)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed | `handoff/design-compact.md` |
| sa | confirmed | `handoff/sa-compact.md` |

Full cite (chỉ khi compact thiếu): `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · `_data-analy/features/web-rmms-ph-plan-info-{control-hint,real-data}.md`

## 1. Scope summary

| | |
|--|--|
| Goal | Wire hub `planInfo` (+ twin) → Live List(+Detail RO) work-orders · auth next= · mount alias |
| Screens | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST · PH-LIST-TWIN · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC |
| In | Hub 1 nút · search/list/detail RO · session gate · public `/cuc`+hotline giữ · twin hub/list nếu hàng có |
| Out | siblings zone/routine/periodic/emergency · write API · invent PlanInfo* · Kind B · DES-GRID · `workType=` |

## 2. route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A alias→product | `/web-rmms-ph-plan-info` → `/cuc/ke-hoach/thong-tin` | **selected** — Design GAP-PH-ROUTE-ALIAS · Dev mount |
| B invent product | — | **cấm** |
| C custom | — | không |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-ph-plan-info` | mfeStdRoute / mfeStdUrl |
| hub | `/cuc/ke-hoach` | PH-HUB · PlanHub `planInfo` · bỏ placeholder |
| list | `/cuc/ke-hoach/thong-tin` | product · PH-01..05 |
| detail | `/cuc/ke-hoach/thong-tin/:id` (or in-stack) | PH-10 · RO |
| twin.hub | `/hoat-dong/ke-hoach` | PH-HUB-TWIN · cùng nút nếu hàng có |
| twin.list | `/hoat-dong/ke-hoach/thong-tin` | PH-LIST-TWIN |
| auth | `/dang-nhap?next=/cuc/ke-hoach/thong-tin` | PH-AUTH |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | PH-PUBLIC · **không** đụng plan-info |

## 3. FormMode ↔ API (Live KEEP)

| Mode | Zone | API |
|------|------|-----|
| hub nav | PH-HUB / PH-HUB-TWIN | — (navigate only · bỏ placeholder) |
| list/search | PH-01..05 | API-01 GET `mobile-bff/api/v1/maintenance/work-orders` (?search/page/pageSize · **cấm** workType=) |
| detail | PH-10 | API-02 GET `…/work-orders/{id}` RO |
| auth | PH-AUTH | session · `/dang-nhap?next=` |
| write | — | **OUT** · **cấm** POST/PUT/DELETE P1 |

## 4. PackKind N/A (Kind B §2a — ghi rõ)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | LinErpListFilterBar / DES-GRID **N/A** phone · search Text only |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / write |
| T-UI-LEAVE-01 dirty | **N/A** | RO only · errors = toast/`useAlert` · **cấm** native |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 | **N/A** | API mới = none · reuse WorkOrder · migration skip · **cấm** invent PlanInfo* |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 | **N/A** | không CRUD / filter bar |
| T-UI-RPT-* · T-UI-MAP-01 · T-UI-AI-* · T-UI-CAM-* | **N/A** | packKind list phone RO only |

## 5. Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-HUB-01 | Dev | — | `/agent-dev` | PH-HUB (+ twin): `planInfo` · **bỏ placeholder** · navigate → product list · 1 nút only · LOOKUP `web-rmms-activity` · **cấm** siblings |
| T-UI-MOUNT-01 | Dev | — | `/agent-dev` | Alias `/web-rmms-ph-plan-info` mount → product `/cuc/ke-hoach/thong-tin` · **GAP-PH-ROUTE-ALIAS** closed |
| T-UI-LIST-01 | Dev | T-UI-MOUNT-01 | `/agent-dev` | PH-01..05: Text/Search + ListRow Code/Title/Route/WorkType/Status/Due/Progress + pager · Live GET work-orders · **cấm** workType= · **cấm** DES-GRID |
| T-UI-EMPTY-01 | Dev | T-UI-LIST-01 | `/agent-dev` | Empty + retry Button · error toast/`useAlert` · **cấm** `window.alert` |
| T-UI-DETAIL-01 | Dev | T-UI-LIST-01 | `/agent-dev` | PH-10: Text RO DTO · GET `{id}` · ProgressPercent RO · back list · **cấm** edit/write |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | Chưa token → replace `/dang-nhap?next=/cuc/ke-hoach/thong-tin` · giữ public `/cuc` + hotline |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → toast/`useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-LIST-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone List(+Detail RO) · AC-L1…L6 · **cấm** ERP Modal/Slideout |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI |
| T-PERM-01 | Dev | T-UI-AUTH-01 | `/agent-dev` | Session gate list/detail · **không** invent PlanInfo permission |
| T-BE-RO-01 | Dev | — | `/agent-dev` | Client Mobile.Bff `:5202` `mobile-bff/api/v1/maintenance/work-orders*` only · **cấm** invent PlanInfo* · **cấm** Web BFF · **cấm** ERP.* · **cấm** workType= · write OUT |
| T-QA-LIST-01 | QA | Dev PASS | `/agent-qa` | Live mfeStdUrl: hub wire · list search/row/pager · detail RO · auth next · empty/error · PNG zones PH-* · e2eQa queued |
| T-QA-TYP-01 | QA | T-QA-LIST-01 | `/agent-qa` | Label/type phone list theo `typography-analy-qa` |
| T-QA-TAB-01 | QA | T-QA-LIST-01 | `/agent-qa` | Tab/focus search→rows→detail→back (no trap) |

## 6. ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / `/dang-nhap` next= | fork auth |
| Nav/chrome | Existing MFE phone shell · PlanHub / CucPublic | invent hub routes |
| Labels | `useFormOptions()` / LOOKUP_STATIC `web-rmms-activity` | hardcode VN lệch |
| Alerts | toast / `useAlert` / Modal | `window.alert`/`confirm` |
| API | Maintenance `work-orders` Live via Mobile.Bff | invent PlanInfo* · ERP.* · Web BFF · workType= |
| Grid/filter | **không dùng** Kind B | clone DES-GRID / LinErpListFilterBar |

## 7. implement.wire

1. Edit PlanHub (`/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach`): `planInfo` → list · remove placeholder trên hàng đó.  
2. Mount alias `/web-rmms-ph-plan-info` → product list(+detail).  
3. New/edit list(+detail) under `/cuc/ke-hoach/thong-tin` (+ twin list) — Live GET work-orders / `{id}` RO.  
4. Auth gate: no token → `/dang-nhap?next=/cuc/ke-hoach/thong-tin`.  
5. BFF: Mobile.Bff `:5202` `mobile-bff/api/v1/maintenance/work-orders*` only · **không** `workType=`.  
6. **Cấm** wire siblings zone/routine/periodic/emergency trên slug này.

## 8. implement.state

- List query: search + page/pageSize · **không** workType.  
- Detail: selected id → GET `{id}` · ProgressPercent RO.  
- Auth: `next` query on login redirect.  
- **Không** form dirty store · **không** write mutation.

## 9. implement.init_data

- **N/A** dropdown invent — labels từ LOOKUP_STATIC / `useFormOptions('web-rmms-activity')` only.

## 10. Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones PH-* · control-hint · sa FormMode↔API (RO)  
- **Cấm** `/erp-filter-form` · invent PlanInfo* · ERP.* · workType=

## 11. Open → Dev

- GAP-PH-ROUTE-ALIAS — Dev mount alias→product (Design chốt)  
- GAP-PH-DOMAIN-MAP — **closed** SA · DOMAIN-MAP slug Maintenance  
- NOTE-SIBLING — **CLOSED** (Out)

## 12. Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/STATUS.md`

## 13. DoR

| Gate | Status |
|------|--------|
| changeScope=`edit_page` + control-hint + real-data | PASS |
| T-* đủ AC + deps · Kind B N/A ghi rõ | PASS |
| route_confirm alias→product | PASS (autoApprove) |
| compact handoff | `handoff/team_lead-compact.md` |
| next | `/agent-dev` · roleOnly stop (GAP-PKT-ROLE-01) |

**team_lead_confirm:** **approve** · autoApprove=ON · `task_204a3daf`

## Next

- `/agent-dev` · implement/`web-rmms-ph-plan-info.md` · e2e **chỉ** `/agent-qa*`
