# SA — Solution — web-rmms-ph-asset-other

> Status: **confirmed** · autoApprove ON · task `task_74ba832f` · 2026-11-14T14:30:00.000Z  
> **Cấm** ERP.* · **cấm** invent PhAssetOther* / AssetOtherController · **cấm** Step 4b / migration @ role SA · **cấm** Write MFE/native · **cấm** web-bff client base · **cấm** e2e / start:std · **cấm** Live list / write P1 · **cấm** Nav list từ placeholder · **cấm** gán mã asset-type · **cấm** mở `/khac` · **cấm** bind `road-routes` (≠ ph-net).

| | |
|--|--|
| Feature | `web-rmms-ph-asset-other` |
| Title | Tài sản khác |
| Role | `sa` |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · phone 430 · N/A ERP Modal/Slideout · N/A DES-GRID / LinErpListFilterBar / Kind B filter |
| domain | **Asset** (`asset`) · cite `road-assets` + Integration `asset-types` · peer `web-rmms-asset-list` / `web-rmms-asset-kcht` / `web-rmms-ph-asset-culvert` · **≠** `web-rmms-ph-net` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · alias `/web-rmms-ph-asset-other` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-other` |
| productRoute | hub `/cuc/tai-san` · twin `/hoat-dong/tai-san` · list `/cuc/tai-san/khac` **deferred** |
| hub | 1 nút tile `other` / LOOKUP `assetOther`+`assetOtherSub`+`placeholder` · **giữ** `data-placeholder=1` + «Chưa có màn hình.» |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm=yes |
| BFF | `Linm.RMMS.Mobile.Bff` `:5202` · prefix `mobile-bff/api/v1` · proxy only |
| contentHash | `sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| solution_confirm | **approve** (autoApprove) |
| sourceFormReady | `no` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/ui/prototype/index.html` |
| demo | **N/A** |

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` · be_repo_confirm |
| Domain | Asset / `asset` · DOMAIN-MAP slug `web-rmms-ph-asset-other` |
| API host | `api/src/…/Domains/Asset/` · **reuse** road-assets when Live · Integration asset-types cite · **P1 no bind** |
| BFF | Mobile.Bff catch-all proxy `asset/road-assets*` · `integration/asset-types*` cite · proxy only = **yes** · **no** new BFF controller |
| MFE | `Linm.Web.RMMS.Mobile` · ui_repo_confirm · edit_page Asset hub placeholder meta |
| Response | ApiResponse / RoadAsset* (future Live) · CommonLib shape |
| Auth perm | future Live `asset.road-assets.read` (cite peer list) · P1 hub shell auth only |
| Persist | none P1 · no-parent-json-field N/A |
| Out of pack | Live list · write · map · invent controller · siblings road/bridge/tunnel/culvert/atgt · ph-net `road-routes` · ERP.* · web-bff · Asset MFE |

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| UI | @linm-soft-org/linm-web-common-components · Mobile kit | no local Lin* clones |
| HTTP | apiClient SSOT · Mobile `VITE_MOBILE_API_URL` | re-export only · **cấm** web-bff base |
| BE | reuse Asset road-assets + Integration asset-types when Live | **cấm** invent PhAssetOther* |
| Auth | shell / dang-nhap `next=` | keep public `/cuc`+hotline |
| Labels | LOOKUP_STATIC `assetOther` / hub tile `other` | **cấm** hardcode VN |
| Persist | no-parent-json-field | placeholder — no write |

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **n/a** | none Live date bind P1 | /review-timezone-implement | re-open **required** khi Live list datetime |
| XCO | **n/a** | none GET {id} P1 | /implement-view-cross-company | re-open **get_only** khi Live detail |
| SHARE | **n/a** | none entity write P1 | /implement-shared-table | future Live → tenant_keep RoadAsset (cite peer) |

AskQuestion (autoApprove ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · 2026-11-14T14:30:00.000Z

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-ph-asset-other` → **Asset** / `asset` |
| Rationale | Hub Tài sản tile «Tài sản khác» · nearest Live (deferred) = `asset/road-assets` + type filter via Integration `asset-types` · **không** domain mới · **≠** Integration `road-routes` (ph-net) |
| Cite peers | `web-rmms-asset-list` (Live road-assets) · `web-rmms-asset-kcht` (asset-types) · `web-rmms-ph-asset-culvert` (sibling placeholder pattern) · **cấm** copy ph-net wire |
| API folder | **reuse** Asset + Integration · Mobile.Bff proxy — **no new** controller/entity P1 |
| **Cấm** | invent PhAssetOther* · ERP.* · web-bff · gán mã type · Live/write P1 · Nav `/khac` · bind road-routes |

**DOMAIN-MAP row (applied — closes GAP-PH-DOMAIN-MAP ownership; Live bind still deferred):**

| Feature slug | Domain Pascal | kebab |
|--------------|---------------|-------|
| `web-rmms-ph-asset-other` | Asset | `asset` · P1 hub placeholder tile `other`/`assetOther` · Live list `/cuc/tai-san/khac` **deferred** · cite `road-assets` + Integration `asset-types` · **≠** ph-net `road-routes` · **cấm** invent PhAssetOther* · **cấm** gán mã type · MFE `Linm.Web.RMMS.Mobile` alias `/web-rmms-ph-asset-other` |

## 2. FormType pack · FormMode↔API

packKind=`list` · formPattern=Mobile hub placeholder · filterBar **N/A** · Live PH-LIST **deferred**.

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| PH-HUB / twin | Placeholder tile `other` / `assetOther` | — | — | **giữ** `data-placeholder=1` + `assetOtherSub` · **cấm** Nav list P1 |
| PH-STD | alias hub-focus stub | — | — | `/web-rmms-ph-asset-other` = hub focus · no list mount |
| PH-LIST / twin | — | — | — | `/cuc/tai-san/khac` **deferred** · no fake |
| PH-AUTH | Navigate | session | — | no token → `/dang-nhap?next=` hub path |
| PH-PUBLIC | `/cuc`+hotline | — | — | keep open |

### Form data inventory (controlHint → API)

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| Hub | assetOther Placeholder | LOOKUP_STATIC | — | giữ placeholder · **cấm** Nav |
| Hub | assetOtherSub Text RO | LOOKUP_STATIC | — | giữ dòng phụ tờ |
| Hub | placeholder Text RO | static copy | — | «Chưa có màn hình.» |
| List | — | — | — | N/A P1 deferred |
| Write | — | — | — | **Out** P1 |

## 3. API catalog

### Live bind P1

**none** — FormMode↔API = Placeholder hub only.

### Cite only (Out P1 this slug · nearest for future Live)

| Method | Path | Note |
|--------|------|------|
| GET | `mobile-bff/api/v1/integration/asset-types` | GAP-PH-ASSET-TYPE-CODE — **cấm** gán mã P1 · cite kcht peer |
| GET | `mobile-bff/api/v1/asset/road-assets` | GAP-PH-LIST-API — deferred PH-LIST · cite asset-list peer · **cấm** invent |
| GET | `…/integration/road-routes*` | **Out** — ph-net only · **cấm** bind trên slug này |
| POST/PUT/DELETE | `…/asset/road-assets*` | peer adjust/collect — **Out** P1 |

## 4. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | sole FE entry · proxy asset/integration · auth rewrite · **no** new BFF surface P1 |
| RMMS.Service.Api | existing Asset + Integration — **no new** PhAssetOther controller |
| web-bff | cite only — **not** Mobile client base |

## 5. Entity / migration

| Item | Decision |
|------|----------|
| Entity | **none** P1 · future reuse RoadAsset (cite peer) — **cấm** invent |
| Tables new | **none** |
| EF migration | **none** · Schema_* skip |
| Step 4b | **skip** @ SA (roleOnly) |
| Persist gate | no parent *Json — placeholder |

## 6. List quality gates (SA contract → TL)

| Gate | This pack |
|------|-----------|
| LKP | LOOKUP_STATIC hub tile only |
| FIELD | N/A Live bind P1 |
| PROD | **cấm** Dev note / stub / GAP text on UI (giữ product placeholder copy) |
| UX | phone 430 · hub placeholder |
| HIST | N/A |
| LEAVE | N/A dirty · **cấm** alert |
| CFG / FILTER-BAR | **N/A** phone · **không** LinErpListFilterBar |
| CRUD | **N/A** write Out · **cấm** fake list |

## 7. FE surface (SA contract — Dev implements · HOW=TL)

| Zone | Contract |
|------|----------|
| PH-HUB (+ twin) | **giữ** tile `other`/`assetOther`+`assetOtherSub`+`placeholder` · `data-placeholder=1` · **cấm** Nav `/khac` · siblings Out |
| PH-STD | alias hub-focus stub · **cấm** list mount P1 |
| PH-LIST | **deferred** — Dev **không** mở `/khac` P1 |
| Auth | no token → dang-nhap `next=` khi cần |
| Out | invent API · Live bind · write · ERP · web-bff · native · ph-net wire · gán mã type |

## 8. Risks / open

| ID | Status |
|----|--------|
| GAP-PH-DOMAIN-MAP | **closed** — slug row applied (ownership) · Live still deferred |
| GAP-PH-ASSET-TYPE-CODE | open → BE trước Live · **cấm** gán mã @ Dev P1 |
| GAP-PH-LIST-API | open → SA/BE re-pass trước Live · Dev **không** mở `/khac` P1 |
| GAP-PH-ROUTE-ALIAS | open → Dev hub-focus stub mount |
| NOTE-≠-PH-NET | hard — **cấm** `road-routes` |
| NOTE-SIBLING / NOTE-SCOPE / NOTE-META | Out · Dev meta-only |

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-asset-other` / `list` |
| phase_from / phase_to | sa → team-lead |
| STATUS | confirmed |
| Context / Demo / DI | context feature md · Demo N/A · DI N/A |
| controlHint / UNCLEAR | Placeholder hub · open = TYPE-CODE / LIST-API / ROUTE-ALIAS (non-blocking placeholder DoD) |
| Screens / Pattern | PH-* · Mobile hub placeholder |
| peerStdUrl / reviewUrl | `http://localhost:9301/web-rmms-ph-asset-other` · prototype reviewUrl |
| APIs / FormMode↔API | none Live · cite asset-types + road-assets |
| TZ/XCO/SHARE | n/a / n/a / n/a |
| entity/migration | none |
| BFF vs API | Mobile proxy · reuse Asset/Integration |
| Open questions | none blocking placeholder DoD |
| Next AskQuestion | TL `route_confirm` / task pack |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T14:30:00.000Z` · `changeScope=edit_page` · `solution_confirm=approve`
