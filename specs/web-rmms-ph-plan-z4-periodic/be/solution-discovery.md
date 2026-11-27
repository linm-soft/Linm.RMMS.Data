# SA — Solution — web-rmms-ph-plan-z4-periodic

> Status: **confirmed** · autoApprove ON · task `task_fa2a1dcf` · 2026-11-14T04:35:00.000Z  
> **Cấm** ERP.* · **cấm** invent Zone4Periodic* / list controller · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** map workType=repair|inspect|emergency · **cấm** Nav list P1 · **cấm** Live GET bind P1.

| | |
|--|--|
| Feature | `web-rmms-ph-plan-z4-periodic` |
| Title | Khu Quản lý đường bộ 4 — Sửa chữa định kỳ |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Maintenance** (`maintenance`) cite · Live list **deferred** · Integration cite (departments\|org-units) zone code **deferred** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-plan-z4-periodic` = hub-focus stub |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-periodic` |
| productRoute | hub `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` · product list `/cuc/ke-hoach/khu-4/dinh-ky` **deferred** |
| hub | 1 nút `planZone4` × `planPeriodic` · **giữ** `data-placeholder=1` + LOOKUP placeholder |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only · **no** P1 call |
| contentHash | `sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| sourceFormReady | `no` |
| solution_confirm | **approve** (autoApprove) |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Maintenance / `maintenance` (provisional ownership) · Integration cite for zone · **no** Live bind P1 |
| API host | **none P1** · nearest cite only: `WorkOrdersController` · departments\|org-units |
| BFF | Mobile.Bff catch-all proxy · proxy only = **yes** · **no** new BFF controller · **no** P1 HTTP |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page PlanHub placeholder only |
| Response | N/A P1 (no Live) |
| Auth perm | shell gate only P1 · Live perm deferred với list |
| Persist | none · no-parent-json-field N/A |
| Out of pack | Live list · write · map · invent controller · siblings zone1/2/3 · zone4 routine/sudden · planInfo · mock list |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | **no** P1 call · **cấm** web-bff base |
| BE | cite WorkOrders / Integration | **cấm** invent Zone4Periodic* · **cấm** invent list API |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | `useFormOptions('web-rmms-activity')` LOOKUP_STATIC | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **none** | no Live date fields P1 | /review-timezone-implement | re-open when Live list |
| XCO | **none** | no GET `{id}` P1 | /implement-view-cross-company | re-open when Live |
| SHARE | **n/a** | no entity write/list P1 | /implement-shared-table | re-open when Live → likely tenant_keep WorkOrder |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_none` · `sa_xco_gate=xco_none` · `sa_shared_table=share_na` · 2026-11-14T04:35:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-plan-z4-periodic` → **Maintenance** / `maintenance` (**provisional** · Live deferred) |
| Rationale | Hub Kế hoạch «Khu 4 × Sửa chữa định kỳ» · P1 = placeholder only · **không** domain mới · **không** Live map tới khi GAP đóng |
| Cite peers | `web-rmms-activity` (hub LOOKUP) · `web-rmms-ph-plan-z4-routine` (sibling placeholder Out) · `web-rmms-ph-plan-z3-periodic` (peer placeholder Out) · `web-rmms-ph-plan-info` (hub sibling Out) · `web-rmms-work` (work-orders cite) |
| API folder | **none P1** · Mobile.Bff — no new controller |
| **Cấm** | invent Zone4Periodic* · invent list controller · ERP.* · web-bff client · map workType · Nav list P1 · Live GET P1 |

**DOMAIN-MAP row (provisional — GAP-PH-DOMAIN-MAP open until Live):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-plan-z4-periodic` | Maintenance | `maintenance` · **P1 no Live** · hub planZone4×planPeriodic placeholder · alias hub-focus stub · product list deferred · **cấm** invent list API / workType map |

Khi Live (BE follow-up, **không** invent ở SA P1): resolve workType đúng tờ «Sửa chữa định kỳ» + zone code Khu 4 từ Integration · rồi đóng GAP-PH-DOMAIN-MAP / WORKTYPE / ZONE-CODE / LIST-API trên STATUS.

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live list **deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Accordion `planZone4` · Placeholder `planPeriodic` | — | — | **giữ** `data-placeholder=1` · **cấm** Nav list |
| PH-HUB | Text RO placeholder dòng phụ | — | — | giữ |
| PH-STD | hub-focus stub | — | — | alias = hub · **cấm** mount list |
| PH-LIST / twin | — | — | — | **deferred** · no fake |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | planZone4 Accordion | LOOKUP_STATIC | — | expand only |
| Hub | planPeriodic Placeholder | LOOKUP_STATIC | — | data-placeholder=1 · **cấm** Nav |
| Hub | placeholder Text RO | LOOKUP_STATIC | — | dòng phụ |
| List | — | — | — | **N/A P1 deferred** |
| Write | — | — | — | **Out** |

## 3. API catalog

### P1 — no Live endpoints

| | |
|--|--|
| Purpose | Placeholder hub only — **zero** FormMode↔API Live bind |
| Form surfaces | PH-HUB / PH-HUB-TWIN / PH-STD |
| Write | none |
| Errors | N/A Live |

### Cite only (nearest — **không** bind P1)

| Cite id | Path | Why cite | Bind P1? |
|---------|------|----------|----------|
| CITE-01 | `GET mobile-bff/api/v1/maintenance/work-orders` | peer Live list shape · AllowedWorkTypes | **no** — GAP-PH-WORKTYPE / LIST-API |
| CITE-02 | `GET mobile-bff/api/v1/integration/departments` \| `org-units` | zone / org mã Khu 4 | **no** — GAP-PH-ZONE-CODE |

**Cấm** invent controller / DTO / query `workType=` map tới repair|inspect|emergency · **cấm** client gọi CITE-* ở P1.

### Future Live (deferred — BE/SA re-open when GAP closed)

| Future | Notes |
|--------|-------|
| F-API-01 list | Product `/cuc/ke-hoach/khu-4/dinh-ky` · chỉ sau khi workType + zone code SSOT · reuse WorkOrders **nếu** map khớp tờ · else BE design mới (không invent ở role này) |
| F-API-02 detail | opt RO · same reopen |
| Migration | **none** P1 · Step 4b **skip** @ SA |

## 4. BFF vs API

| Concern | Decision |
|---------|----------|
| BFF role P1 | **idle** — no proxy call from feature |
| New BFF controller | **no** |
| API host change | **no** P1 |
| Web BFF | **cấm** |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · cite WorkOrder only |
| Migration | **none** · Step 4b skip @ SA |
| Parent JSON | N/A |

## 6. Auth / route / alias

| Item | Decision |
|------|----------|
| Auth | shell gate · `/dang-nhap?next=` → hub path |
| Public | `/cuc` + hotline keep open |
| Alias | `/web-rmms-ph-plan-z4-periodic` = **hub-focus stub** · Dev **không** mount PH-LIST |
| Twin | `/hoat-dong/ke-hoach` cùng 1 nút nếu có |
| Leave | N/A dirty · cấm alert |
| Optional Dev | NOTE-MFE-ATTR focus giống z1–z3 · vẫn **cấm** Nav |

## 7. Open GAPs (carry → TL/Dev/BE)

| GAP | Owner | Action |
|-----|-------|--------|
| GAP-PH-WORKTYPE | BE when Live | **cấm** map repair/inspect/emergency · resolve đúng tờ «Sửa chữa định kỳ» |
| GAP-PH-ZONE-CODE | BE when Live | mã Khu 4 từ Integration |
| GAP-PH-LIST-API | BE when Live | **không** invent controller @ SA/Dev P1 |
| GAP-PH-DOMAIN-MAP | SA reopen when Live | provisional Maintenance row above |
| GAP-PH-ROUTE-ALIAS | Dev | hub-focus stub · **cấm** mount list P1 |

## 8. DoR / handoff

| Check | Result |
|-------|--------|
| Design confirmed | yes · compact + reviewUrl |
| FormMode↔API P1 | Placeholder · **no** Live |
| entity/migration | none |
| BFF vs API | Mobile proxy only · no P1 call |
| solution_confirm | **approve** (autoApprove) |
| Write MFE/native | **cấm** @ SA |
| compact | `handoff/sa-compact.md` |

## Full paths

- design: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/ui/design.md`
- control-hint: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-periodic-control-hint.md`
- real-data: `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-plan-z4-periodic-real-data.md`
- prior design compact: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/handoff/design-compact.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/STATUS.md`
- DOMAIN-MAP: `D:/AI-QLBD/Linm.RMMS.WebService/docs/DOMAIN-MAP.md`
