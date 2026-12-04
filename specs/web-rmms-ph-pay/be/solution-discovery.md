# SA — Solution — web-rmms-ph-pay

> Status: **confirmed** · autoApprove ON · task `task_1f3cf9fe` · 2026-11-14T10:42:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhPay* / PayController · **cấm** bind `GET contract/contracts` as pay · **cấm** POST/PUT/DELETE P1 · **cấm** Step 4b / migration / e2e / start:std @ SA · **cấm** Write MFE/native · **cấm** Web BFF client base · **cấm** Nav list từ placeholder · **cấm** đụng peer accept.

| | |
|--|--|
| Feature | `web-rmms-ph-pay` |
| Title | Thanh toán hồ sơ / KL — hub placeholder |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone ≤430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B |
| domain | **Contract** (`contract`) · cite `contracts` (**≠** pay) · hub surface peer Patrol `web-rmms-ph-accept` / `nghiem-thu` · **cấm** invent PhPay domain |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-pay` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| productRoute | hub `/cuc/nghiem-thu` · twin `/hoat-dong/nghiem-thu` · list `/cuc/nghiem-thu/thanh-toan` **deferred** |
| hub | 1 nút row `pay` / LOOKUP `acceptPay`+`acceptPaySub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» · **cấm** Nav |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-pay/ui/prototype/index.html` |
| demo | **N/A** |
| data-import | **N/A** (LOOKUP_STATIC hub · no Excel) |
| peer | `web-rmms-ph-accept` (hub accept Out this slug) · DOMAIN-MAP `contract` / `contracts` cite ≠ pay · Auth `dang-nhap` |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Contract / `contract` · DOMAIN-MAP slug `web-rmms-ph-pay` |
| API host | `api/src/…/Domains/Contract/` · **future** pay resource when API exists · **P1 no bind** · **cấm** invent |
| BFF | Mobile.Bff catch-all proxy · proxy only = **yes** · **no** new BFF controller P1 |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page hub placeholder meta |
| Response | future ApiResponse / Contract* pay DTO — **none** P1 |
| Auth perm | P1 hub shell auth only · future Live when PAY-API |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · invent PhPay* · bind contracts-as-pay · peer accept · ERP.* · web-bff · native |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | cite Contract `contracts` ≠ pay · **cấm** invent PhPay* | GAP-PH-PAY-API open |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `acceptPay`+`acceptPaySub`+`placeholder` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live pay datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep Contract entity (cite) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T10:42:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-pay` → **Contract** / `contract` |
| Rationale | Hub Nghiệm thu tile «Thanh toán» · nearest cite = `contract/contracts` (**≠** pay surface) · **không** domain mới · **không** reuse Patrol `nghiem-thu` as pay API · peer accept Out |
| Cite peers | DOMAIN-MAP `contract` · `contracts` · hub peer `web-rmms-ph-accept` (accept only) · Auth · LOOKUP `web-rmms-activity` |
| API folder | **reuse** Contract when PAY API exists · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent PhPay* · bind contracts as pay · ERP.* · web-bff · Live/write P1 · Nav `/thanh-toan` · đụng accept |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred · PAY-API open):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-pay` | Contract | `contract` · P1 hub placeholder tile `pay`/`acceptPay` · Live list `/cuc/nghiem-thu/thanh-toan` **deferred** · cite `contracts` **≠** pay · **cấm** invent PhPay* · **cấm** bind contracts-as-pay · **cấm** POST/PUT/DELETE P1 · migration skip · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-pay` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred** · sourceFormReady=`no`.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-00 chrome | page shell | — | — | phone 430 |
| PH-HUB hub.pay | Placeholder | — | — | **giữ** `data-placeholder=1` · LOOKUP acceptPay · **cấm** Nav |
| PH-HUB hub.paySub | Text RO | — | — | acceptPaySub giữ |
| PH-HUB hub.placeholder | Text RO | — | — | «Chưa có màn hình.» giữ |
| PH-HUB-TWIN | same if row | — | — | twin hub · **cấm** accept |
| PH-HUB hub.accept | — | — | — | **OUT** peer |
| PH-LIST / twin | — | — | — | `/thanh-toan` **deferred** · no fake |
| PH-STD | alias hub-focus | — | — | `/web-rmms-ph-pay` = hub stub · Design CLOSED |
| PH-AUTH auth.gate | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | acceptPay Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | acceptPaySub Text RO | LOOKUP_STATIC | — | giữ sub |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only · **GAP-PH-PAY-API** open.

### Cite only (Out P1 this slug · nearest — **cấm** bind as pay)

| Method | Path | Note |
|--------|------|------|
| GET | `mobile-bff/api/v1/contract/contracts` | nearest Contract cite · **≠** pay · **cấm** bind P1 |
| GET | `web-bff/api/v1/contract/contracts` | cite only · **not** Mobile client |
| POST/PUT/DELETE | any pay / contracts* | **Out** P1 · **cấm** invent |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy Contract when Live · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Contract — **no new** PhPay controller P1 |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse/extend Contract when PAY-API — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub `acceptPay`+`acceptPaySub`+`placeholder` |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list · **cấm** contracts-as-pay |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `pay`/`acceptPay` placeholder · `data-placeholder=1` · **cấm** Nav `/thanh-toan` · accept Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/thanh-toan` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · contracts-as-pay · peer accept |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership Contract) · Live still deferred |
| GAP-PH-PAY-API | **open** → BE trước Live · **cấm** invent · **cấm** bind contracts-as-pay @ Dev P1 |
| GAP-PH-ROUTE-ALIAS | **CLOSED Design** — hub-focus stub · Dev mount alias |
| NOTE-PEER-ACCEPT / NOTE-NEAR-CONTRACT / NOTE-OLD-ROUTE / NOTE-SCOPE | **CLOSED Design** |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-pay` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = PAY-API (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-pay` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite contracts ≠ pay |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Contract (future) |
| Open questions | GAP-PH-PAY-API (non-blocking P1 placeholder) |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

| Key | Value |
|-----|-------|
| skillVersion | 2026.09.05.03 |
| contentHash | sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35 |
| writtenAt | 2026-11-14T10:42:00.000Z |
| solution_confirm | approve |
