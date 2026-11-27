# Team lead — Task — web-rmms-ph-plan-z4-periodic

> Status: **confirmed** · `task_79ab2290` · roleOnly=`team_lead` · autoApprove=ON · writtenAt=`2026-11-14T04:40:00.000Z`  
> skillVersion=`2026.09.05.03` · contentHash=`sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676`

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z4-periodic` |
| Title | Khu 4 — Sửa chữa định kỳ · hub placeholder P1 (list deferred) |
| Role | `team_lead` · `/agent-team-lead` |
| packKind | `list` · **surface = Mobile hub placeholder** — **≠** Kind B Modal/Slideout · **≠** Live list P1 |
| changeScope | `edit_page` · **cấm** `new_page`+Asset · 1 nút `planZone4`×`planPeriodic` only |
| formPattern | Mobile ≤430 · hub placeholder · **giữ** `data-placeholder=1` · no Live bind P1 |
| formType pack | Phone hub placeholder · §2a Kind B Grid/filter/CRUD T-* = **N/A** |
| DES-GRID / LinErpListFilterBar | **N/A** phone · filterBar Kind B **N/A** |
| demo | **N/A** · hash skip · **cấm** re-scan |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` + `Linm.RMMS.Mobile.Bff` :5202 · cite Maintenance/Integration only · **cấm ERP.*** · **cấm Web BFF** · **cấm invent Zone4Periodic*** · **cấm** bind work-orders P1 · **cấm** `workType=` map |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/ui/prototype/index.html` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-periodic` |
| mfeStdRoute | alias `/web-rmms-ph-plan-z4-periodic` |
| productRoute (deferred) | `/cuc/ke-hoach/khu-4/dinh-ky` · **P1 không mount list** |
| twinHub | `/hoat-dong/ke-hoach` · cùng 1 nút nếu hàng có |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / start:std ở team_lead |
| `devSlash` | `/agent-dev` |
| entity/migration | **none** · Step 4b **skip** @ SA/TL |
| TZ / XCO / SHARE | none / none / n/a (re-open when Live) |
| taskId | `task_79ab2290` |
| versionGate | `ok` |

**Cấm:** implement code ở TL · ERP.* · invent Zone4Periodic* / list controller · invent product list mount P1 · Nav list · bỏ `data-placeholder=1` · map workType repair/inspect/emergency · POST/PUT/DELETE · native `alert` · yarn build/e2e/start:std · Step 4b · Web BFF · siblings zone1/2/3 / zone4 routine/sudden / planInfo.

## 0. Priors (compact)

| Role | Status | Compact |
|------|--------|---------|
| data_analy | confirmed | `handoff/data_analy-compact.md` |
| po | confirmed | `handoff/po-compact.md` |
| design | confirmed | `handoff/design-compact.md` |
| sa | confirmed | `handoff/sa-compact.md` |

Full cite (chỉ khi compact thiếu): `po/requirement.md` · `ui/design.md` · `be/solution-discovery.md` · `_data-analy/features/web-rmms-ph-plan-z4-periodic-{control-hint,real-data}.md`

## 1. Scope summary

| | |
|--|--|
| Goal | **Giữ** hub placeholder `planZone4`×`planPeriodic` «Sửa chữa định kỳ» · alias hub-focus stub · **không** Live list P1 |
| Screens | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · PH-LIST deferred |
| In | 1 nút accordion + placeholder Text RO · LOOKUP `web-rmms-activity` · auth gate public keep · std alias hub-focus · optional focus attr (NOTE-MFE-ATTR) |
| Out | Live GET/Write bind · list mount `/khu-4/dinh-ky` · siblings · invent API · Kind B · DES-GRID |

## 2. route_confirm (autoApprove)

| Option | Path | Chốt |
|--------|------|------|
| A alias→list product | `/web-rmms-ph-plan-z4-periodic` → `/cuc/ke-hoach/khu-4/dinh-ky` | **rejected P1** — list deferred |
| B invent product | — | **cấm** |
| C hub-focus stub | `/web-rmms-ph-plan-z4-periodic` = focus hub `planZone4`×`planPeriodic` | **selected** — Design/SA GAP-PH-ROUTE-ALIAS |

`source.routes` (confirmed):

| id | path | note |
|----|------|------|
| alias.std | `/web-rmms-ph-plan-z4-periodic` | PH-STD · hub-focus stub · **no list mount** |
| hub | `/cuc/ke-hoach` | PH-HUB · PlanHub `planZone4`×`planPeriodic` · **giữ** placeholder |
| list | `/cuc/ke-hoach/khu-4/dinh-ky` | PH-LIST · **deferred** · Dev **cấm** mount P1 |
| twin.hub | `/hoat-dong/ke-hoach` | PH-HUB-TWIN · cùng nút nếu hàng có · giữ placeholder |
| twin.list | `/hoat-dong/ke-hoach/khu-4/dinh-ky` | PH-LIST-TWIN · deferred |
| auth | `/dang-nhap?next=/cuc/ke-hoach` | PH-AUTH · next= hub (không list) |
| public.keep | `/cuc` · `/cuc/duong-day-nong` | PH-PUBLIC · **không** đụng slug này |

## 3. FormMode ↔ API (Placeholder · no Live P1)

| Mode | Zone | API |
|------|------|-----|
| hub accordion | PH-HUB / PH-HUB-TWIN | — expand only · LOOKUP labels |
| hub placeholder | planPeriodic | — **giữ** `data-placeholder=1` · **cấm** Nav |
| std alias | PH-STD | — hub-focus · no list |
| auth | PH-AUTH | session · `/dang-nhap?next=/cuc/ke-hoach` |
| list/search | PH-LIST | **OUT P1** · cite only GET `maintenance/work-orders` · **cấm** bind |
| write | — | **OUT** · **cấm** POST/PUT/DELETE P1 |

## 4. PackKind N/A (Kind B §2a — ghi rõ)

| Task id | Status | Lý do |
|---------|--------|-------|
| T-UI-FILTER-01 · T-UI-CFG-01 | **N/A** | LinErpListFilterBar / DES-GRID **N/A** · no list P1 |
| T-UI-FORM-01 · T-UI-ACT-01 · T-UI-LKP-01 · T-UI-FIELD-01 · T-UI-HIST-01 | **N/A** | không master form / write |
| T-UI-LEAVE-01 dirty | **N/A** | no form dirty · errors = toast/`useAlert` · **cấm** native |
| T-UI-LIST-01 · T-UI-EMPTY-01 · T-UI-DETAIL-01 | **N/A** | Live list/detail **deferred** P1 |
| T-BE-CRUD-01 · T-BE-UISCHEMA-01 · T-BE-INIT-01 · T-BE-RO-01 | **N/A** | no Live bind · no invent Zone4Periodic* · migration skip |
| T-QA-CRUD-01 · T-QA-FORM-01 · T-QA-FILTER-01 · T-QA-FILTER-02 · T-QA-LIST-01 | **N/A** | no CRUD / filter / Live list P1 |
| T-UI-RPT-* · T-UI-MAP-01 · T-UI-AI-* · T-UI-CAM-* | **N/A** | packKind hub placeholder only |

## 5. Tasks (ACTIVE)

| id | Role | deps | devSlash | DoD (PASS) |
|----|------|------|----------|------------|
| T-UI-HUB-01 | Dev | — | `/agent-dev` | PH-HUB (+ twin): `planZone4` Accordion expand · `planPeriodic` **giữ** `data-placeholder=1` + LOOKUP placeholder Text · **cấm** Nav list · **cấm** siblings · LOOKUP `web-rmms-activity` |
| T-UI-MOUNT-01 | Dev | — | `/agent-dev` | Alias `/web-rmms-ph-plan-z4-periodic` = **hub-focus stub** (focus planZone4×planPeriodic; optional attr giống z1–z3) · **cấm** mount product list `/khu-4/dinh-ky` · GAP-PH-ROUTE-ALIAS closed as hub-focus |
| T-UI-PLACE-01 | Dev | T-UI-HUB-01 | `/agent-dev` | Placeholder dòng phụ Text RO giữ nguyên · **cấm** fake list rows · **cấm** mock work-orders UI |
| T-UI-AUTH-01 | Dev | — | `/agent-dev` | Chưa token trên hub protected → replace `/dang-nhap?next=/cuc/ke-hoach` · giữ public `/cuc` + hotline |
| T-UI-ALERT-01 | Dev | — | `/agent-dev` | Mọi error/block → toast/`useAlert`/`Modal` · **cấm** native `alert`/`confirm`/`prompt` |
| T-UI-UX-01 | Dev | T-UI-HUB-01 | `/agent-dev` | `dev-ui-ux-constitution` · phone hub · **cấm** ERP Modal/Slideout · **cấm** DES-GRID |
| T-UI-RESP-01 | Dev | T-UI-UX-01 | `/agent-dev` + `/dev-web-responsive` + `/dev-ui-review` | max-width **430** · verify 375 (+ optional 768) |
| T-UI-PROD-01 | Dev | — | `/agent-dev` | End-user: **cấm** note Dev / P1 seed / demo badge trên UI |
| T-PERM-01 | Dev | T-UI-AUTH-01 | `/agent-dev` | Session gate hub · **không** invent Zone4Periodic permission |
| T-BE-NONE-01 | Dev | — | `/agent-dev` | **Không** HTTP Live P1 · **cấm** bind work-orders / departments · **cấm** invent controller · **cấm** Web BFF · **cấm** ERP.* · cite-only OK in comments/docs |
| T-QA-HUB-01 | QA | Dev PASS | `/agent-qa` | mfeStdUrl hub-focus: 1 nút · placeholder còn · **không** Nav list · auth next hub · PNG zones PH-00/HUB/STD/AUTH/PUBLIC · e2eQa queued |
| T-QA-TYP-01 | QA | T-QA-HUB-01 | `/agent-qa` | Label/type phone hub theo `typography-analy-qa` · LOOKUP parity |
| T-QA-TAB-01 | QA | T-QA-HUB-01 | `/agent-qa` | Tab/focus accordion→placeholder (no trap) · **không** require list focus |

## 6. ssot.reuse

| Area | Reuse | Cấm |
|------|-------|-----|
| Auth | Common Auth session / `/dang-nhap` next= | fork auth |
| Nav/chrome | Existing MFE phone shell · PlanHub / CucPublic | invent hub routes · mount deferred list |
| Labels | `useFormOptions()` / LOOKUP_STATIC `web-rmms-activity` | hardcode VN lệch |
| Alerts | toast / `useAlert` / Modal | `window.alert`/`confirm` |
| API | **none P1** · cite Maintenance/Integration only | bind Live · invent Zone4Periodic* · ERP.* · Web BFF · workType map |
| Grid/filter | **không dùng** Kind B | clone DES-GRID / LinErpListFilterBar |

## 7. implement.wire

1. Verify/edit PlanHub (`/cuc/ke-hoach` + twin): `planZone4`×`planPeriodic` — **giữ** `data-placeholder=1` · **không** Nav `/khu-4/dinh-ky`.  
2. Mount alias `/web-rmms-ph-plan-z4-periodic` → hub-focus (scroll/highlight nút; optional focus attr) · **không** list page.  
3. Auth: no token on protected hub → `/dang-nhap?next=/cuc/ke-hoach`.  
4. **Không** client GET work-orders / invent list.  
5. **Cấm** wire siblings zone1/2/3 / zone4 routine/sudden / planInfo trên slug này.

## 8. implement.state

- Accordion expand/collapse local only.  
- Auth: `next` = hub path.  
- **Không** list query · **không** form dirty · **không** write mutation.

## 9. implement.init_data

- **N/A** dropdown invent — labels từ LOOKUP_STATIC / `useFormOptions('web-rmms-activity')` only.

## 10. Skills (Dev load trước Write)

- `/agent-dev` · `/dev-web-responsive` · `/dev-ui-review` · `dev-ui-ux-constitution`  
- Cite: design.md · prototype zones PH-* · control-hint · sa FormMode↔API (Placeholder)  
- **Cấm** `/erp-filter-form` · invent Zone4Periodic* · ERP.* · Live list bind · workType map

## 11. Open → Dev / later BE

- GAP-PH-ROUTE-ALIAS — Dev: hub-focus stub · **cấm** list mount P1  
- GAP-PH-WORKTYPE / ZONE-CODE / LIST-API — **open** → BE when Live (SA P1: no invent / no bind)  
- GAP-PH-DOMAIN-MAP — provisional Maintenance · SA reopen when Live  
- NOTE-MFE-ATTR — optional Dev focus attr (giống z1–z3) · vẫn **cấm** Nav  
- NOTE-SIBLING — **CLOSED** (Out)

## 12. Inputs (full — chỉ khi compact thiếu)

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/ui/design.md`
- sa: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/be/solution-discovery.md`
- po: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/po/requirement.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-periodic-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-periodic-real-data.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/STATUS.md`

## 13. DoR

| Gate | Status |
|------|--------|
| changeScope=`edit_page` + control-hint + real-data | PASS |
| T-* đủ AC + deps · Kind B / Live list N/A ghi rõ | PASS |
| route_confirm hub-focus stub (autoApprove) | PASS |
| compact handoff | `handoff/team_lead-compact.md` |
| next | `/agent-dev` · roleOnly stop (GAP-PKT-ROLE-01) |

**team_lead_confirm:** **approve** · autoApprove=ON · `task_79ab2290`

## Next

- `/agent-dev` · implement/`web-rmms-ph-plan-z4-periodic.md` · e2e **chỉ** `/agent-qa*`
