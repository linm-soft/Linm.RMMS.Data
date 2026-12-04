# SA — Solution — van-de-checklist (Mẫu kiểm tra)

| Field | Value |
|-------|-------|
| feature | `van-de-checklist` |
| title | [Mobile] [Incident] -> Mẫu kiểm tra theo loại tài sản |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_9ee70359`) |
| changeScope | `new_page` |
| packKind | **`sheet`** · `#incCfgPage` / `INC-CFG` / `DES-MOB-INC-CFG` · BY-URL `/van-de/checklist` · **cấm** bottom-sheet · **cấm** gộp van-de-moi ticks |
| stack | `native_dual` |
| Feature Kind | **sheet** · entry van-de toolbar btnChecklist · pick asset → tabs/lines CRUD → confirm → reload |
| thisAction | **Admin mẫu checklist** only · **cấm** invent Kind A–G / export / van-de list·create ticks UI |
| domain | **Incident** (checklist tabs·lines) · **Integration** (asset-types) · **cấm** invent `VanDeChecklistController` / ERP.* |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_7a656242` · design_confirm=approve · DUAL-01 closed |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_f7f1aacb` |
| prior · data_analy | **confirmed** · `_data-analy/van-de-checklist-*.md` · contentHash `sha256:van-de-checklist-ch-20261120` · bffContentHash `sha256:van-de-checklist-bff-20261120` |
| peer | `van-de` = parent · `van-de-moi` = GET checklist consumer keep · web-rmms-incident cite — **không** overwrite |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role SA |
| versionGate | `first-write` |
| taskId | `task_9ee70359` |
| confirmedBy | agent autoApprove · `task_9ee70359` |
| updatedAt | `2026-11-20T09:55:00.000Z` |

**Cấm:** invent `api/v1/van-de*` · invent path ngoài BFF table · clone domain controller trên Mobile.Bff · app `:5101` · ERP.* · `mfeStdUrl` / `yarn start:std` · system `UIAlert` / `AlertDialog` · fake asset-types / itemsOrDemo · Write MFE/native ở role SA · Step 4b / migration / e2e ở role này · re-scan demo · overwrite van-de-moi ticks UI.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync · PrivacyInfo / Play Data safety (`GAP-SA-STORE-01`).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm=rmms` |
| Domain | IncidentChecklist (tabs·lines CRUD) · Integration AssetTypes |
| API downstream | existing `IncidentChecklistController` · AssetTypes — **không** dedicated VanDeChecklist* |
| BFF mobile | `MobileApiProxyController` catch-all → `ApiBase` |
| App | iOS + Android · base `{BffBase}/mobile-bff/api/v1` · **cấm** raw URLSession/OkHttp trong View |
| Sheet | `#incCfgPage` · `INC-CFG` / `DES-MOB-INC-CFG` · pick → tabs/lines · owns chrome «Mẫu kiểm tra theo loại tài sản» · back → van-de |
| GPS / Camera / Map | **n/a** (PO) |
| Offline | Soft banner khi mất mạng · **cấm** fake 200 write · **không** queue admin CRUD (live-only) |
| Persist BE mới | **không** — reuse live checklist + asset-types · Step 4b **N/A** |
| Sibling | van-de (parent nav) · van-de-moi (GET ticks consumer keep) · van-de-detail / trao-doi nav only · web-rmms-incident cite |
| Out of pack | invent van-de API · Kind A–G · Excel/export · van-de list/create ticks · mfeStdUrl · ERP.* |

### Route decision

| | Choice |
|--|--------|
| Slug | `van-de-checklist` → **sheet** · owner `#incCfgPage` / `INC-CFG` / `DES-MOB-INC-CFG` · web `/van-de/checklist` · IncidentChecklistConfigPage |
| App prefix | `mobile-bff/api/v1` |
| App path P1 | `GET integration/asset-types` · `GET incident/checklist?assetTypeCode=` · `POST/PATCH/DELETE incident/checklist/tabs[/{id}]` · `POST/PATCH/DELETE incident/checklist/lines[/{id}]` |
| Step 4b | **N/A** — không endpoint/migration mới · gaps = client wire + Admin delete gate + empty/fail |
| Rationale | BFF table CLOSED · real-data pick→catalog→draft→write→reload · domain Incident live · **cấm** invent |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` | **cấm** `VanDeChecklistController` local |
| BE HTTP | IncidentChecklist · AssetTypes | **cấm** invent van-de path |
| Catalog | GET `integration/asset-types` | fold VN client · **GAP-MOB-VDC-PICK-01** |
| Load mẫu | GET `incident/checklist?assetTypeCode=` | after pick · **GAP-MOB-VDC-CAT-01** |
| Tabs CRUD | POST/PATCH/DELETE `…/tabs` | body `{ assetTypeCode, name }` · patch `{ name?, showOnTemplate?, sortOrder? }` |
| Lines CRUD | POST/PATCH/DELETE `…/lines` | body `{ tabId, name }` · patch name·show·sortOrder |
| Delete gate | JWT + packageCode Admin | hide delete non-admin · 403 banner · **GAP-MOB-VDC-DEL-01** |
| Wire / nav | UseCases + ApiClient · back → van-de | **GAP-MOB-VDC-WIRE-01** · **GAP-MOB-VDC-NAV-01** |
| HTTP app | UseCases + ApiClient | **cấm** raw HTTP trong View |
| Offline | soft banner only | **cấm** fake success · **không** offline queue admin write |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Kit | LargeTitle/TopBar · search · ListRow · Segment · EditRow · confirm · banner | kit_missing Design **approve** |
| Modals | `#checklist-confirm` | **cấm** system alert |
| Surfaces | Full screen sheet · **cấm** bottom-sheet packKind |
| Tabs | catalog Segment when >1 only · shell tabs **none** | **cấm** invent shell tab |
| Dual | iOS + Android same zones | **GAP-MOB-VDC-DUAL-01** Design **closed** |
| Peer pack | van-de · van-de-moi · web-rmms-incident | **keep** · **không** overwrite |

---

## BFF / API contract (from analy BFF table)

| Action / zone | Method | App path | BFF | Downstream | Gap |
|---------------|--------|----------|-----|------------|-----|
| Catalog loại TS | GET | `integration/asset-types` | proxy | AssetTypes | **CLOSED** · **PICK-01** wire |
| Load mẫu | GET | `incident/checklist?assetTypeCode=` | proxy | IncidentChecklist.Get | **CLOSED** · **CAT-01** wire |
| Thêm tab | POST | `incident/checklist/tabs` | proxy | CreateTab | **CLOSED** · `{ assetTypeCode, name }` |
| Sửa / hiện tab | PATCH | `incident/checklist/tabs/{id}` | proxy | PatchTab | **CLOSED** · `{ name?, showOnTemplate?, sortOrder? }` |
| Xóa tab | DELETE | `incident/checklist/tabs/{id}` | proxy | DeleteTab | **CLOSED** · 403 non-admin · **DEL-01** |
| Thêm hạng mục | POST | `incident/checklist/lines` | proxy | CreateLine | **CLOSED** · `{ tabId, name }` |
| Sửa / hiện / reorder line | PATCH | `incident/checklist/lines/{id}` | proxy | PatchLine | **CLOSED** |
| Xóa hạng mục | DELETE | `incident/checklist/lines/{id}` | proxy | DeleteLine | **CLOSED** · 403 · **DEL-01** |
| Auth / role gate | — | — | — | JWT + packageCode | canDelete local + 403 |

### Query

`assetTypeCode` (required for GET after pick) · **không** invent filter status/route.

### Client outcome (HARD)

| Outcome | UI |
|---------|-----|
| GET asset-types OK | match list ≤8 · empty → hint pick |
| GET asset-types fail | empty list · **cấm** fake types |
| GET checklist OK | bind tabs/lines · default tab[0] |
| GET checklist fail | banner failText · catalog null |
| Write OK | clear draft · reload GET |
| Write 422 / fail | banner message / «Không lưu được.» |
| DELETE 403 | banner forbidden · hide delete nếu non-admin |

### Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/van-de*` | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |
| GET | `incident/incidents` | parent list `van-de` · **OUT** |
| POST | `incident/incidents` | create `van-de-moi` · **OUT** · chỉ GET checklist ticks consumer |

---

## Device / offline / GPS (HARD)

| Concern | Decision |
|---------|----------|
| GPS | **n/a** |
| Camera / Map | **n/a** |
| Offline | Soft `#errorBanner` khi mất mạng · block write UX · **cấm** fake 200 · **không** queue admin CRUD |
| JWT | BFF Bearer · company headers · Admin packageCode → canDelete |
| Dual | same API + zones iOS/Android |
| Store privacy | no new GPS/Camera for this slug · PrivacyInfo / Play unchanged (`GAP-SA-STORE-01` N/A delta) |

---

## GAP register (SA)

| GAP | Resolution | Owner next |
|-----|------------|------------|
| GAP-MOB-VDC-DEL-01 | Mirror web Admin packageCode · hide delete non-admin · DELETE 403 → banner | Dev dual |
| GAP-MOB-VDC-WIRE-01 | UseCases + ApiClient bind BFF table · empty/fail/422 contract | Dev dual |
| GAP-MOB-VDC-NAV-01 | Entry van-de btnChecklist · back → van-de · BY-URL `/van-de/checklist` | Dev dual |
| GAP-MOB-VDC-PICK-01 | GET asset-types · fold VN · pick → load checklist · **cấm** fake | Dev dual |
| GAP-MOB-VDC-CAT-01 | GET checklist?assetTypeCode= · Segment >1 · EditRow CRUD · confirm · reload | Dev dual |
| GAP-MOB-VDC-DUAL-01 | Design **closed** · SA: same contract dual | Dev dual |
| Step 4b | **N/A** — no new BE/migration | — |

---

## Tasks hint (TL next)

| Id hint | Scope |
|---------|-------|
| T-VDC-IOS-01 | Sheet INC-CFG chrome · search/pick · tabs/lines UI · confirm |
| T-VDC-IOS-02 | UseCases asset-types · checklist GET + tabs/lines CRUD · Admin delete gate |
| T-VDC-IOS-03 | Nav from van-de · offline banner · empty/fail/403 · replace toast stub |
| T-VDC-AND-01..03 | Mirror Android |
| T-VDC-QA-01 | Maestro dual · e2e-qa-mobile · `?empty=1`/`?fail=1`/`?admin=0` parity |
| T-BE | **n/a** Step 4b |

---

## solution_confirm

| Field | Value |
|-------|-------|
| decision | **approve** |
| autoApprove | ON |
| rationale | Design confirmed · BFF table CLOSED · gaps = client wire + Admin delete · no invent API · Step 4b N/A · peer van-de-moi GET consumer keep · DUAL-01 closed |
| next | **team-lead** · `/agent-team-lead-mobile` |
| e2e | queued `/agent-qa*` only |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T09:55:00.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-checklist-sa-sol-20261120 |
| bffContentHash | sha256:van-de-checklist-bff-20261120 |
| priorDesignHash | sha256:van-de-checklist-ch-20261120 |
| taskId | `task_9ee70359` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
