# SA — Solution — web-rmms-role-gate (mobile)

> Status: **confirmed** · autoApprove ON · task `task_d591ceba` · 2026-11-18T13:20:00.000Z  
> **changeScope=`edit_page`** · packKind=`shell` · **cấm** ERP.* · **cấm** invent `RoleGateController` / `role-gate/*` · **cấm** Step 4b / migration run tại SA · **cấm** Write MFE/native · **cấm** web-bff client Mobile · **cấm** demo-json / fake caps · **cấm** enqueue sibling / submit (GAP-MOB-ACT-*).

| | |
|--|--|
| Feature | `web-rmms-role-gate` |
| Title | Quyền QL_HAT và vai theo chức danh (mobile shell gate) |
| Role | `sa` · `/agent-sa-mobile` |
| packKind | `shell` (BY-URL · phone gate) |
| changeScope | `edit_page` |
| formPattern | Mobile full ≤430 · profile RO + visibility · assign peer sheet · N/A ERP Modal |
| domain | **Integration** (`job-titles`) + **Auth profile cite** · consumers Patrol / Incident / Maintenance / Notification |
| mfe | `/Users/mac/LINM-ORG/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · mfeStdRoute `/web-rmms-role-gate` |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| native | iOS `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · Android `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `:5202` · prefix `mobile-bff/api/v1` · **reuse Web BFF** (no fork DTO) |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |
| skillVersion | `2026.11.15.2` |
| solution_confirm | **approve** (autoApprove) |
| design_confirm | **approve** |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html` |
| peerStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| real_view_parity | `v1` |
| demo | **N/A** · **cấm** fake roleCaps / demo SSOT / re-scan |

## 0. Delta vs baseline (edit_page · mobile shell)

| Keep | New / change (this SA) |
|------|------------------------|
| Live `GET auth/profile` · `JobTitlesController` · `rmms_users.JobTitleCode`/`PackageCode` · peer assign/findings/home/shell | Native bind **same** BFF paths · dual iOS/Android zones DES-MOB-RG-* |
| `AuthProfileEnrichMiddleware` (Mobile.Bff) · job-titles Mobile controllers | Contract: app **chỉ** `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` · **cấm** `:500x` / web-bff |
| Seed HAT-*→`QL_HAT` · `NGHIEM-THU` · init-data `QL_HAT` | Keep seed plan · **EF run Dev Step 4b only** |
| Visibility iff `roleCaps` / `packageCode=QL_HAT` | Action-tree: **1 slug** · no sibling enqueue · no submit enqueue |
| dueAt TT41 editable · cấm SlaHours=24 | TZ gate keep required on peer assign |
| DOMAIN-MAP slug Integration | Keep · **cấm** ERP.* |

## 1. Domain / ownership

| Item | Decision |
|------|----------|
| DOMAIN-MAP slug | `web-rmms-role-gate` → **Integration** / `integration` · Auth profile cite |
| API folder | Reuse Auth `GET auth/profile` (+ enrich) · `JobTitlesController` · Mobile.Bff forward |
| **Cấm** | invent `RoleGateController` · `api/v1/role-gate` · ERP.* · web-bff base từ Mobile · fork DTO · mobile-only API nếu Web đã live |

**DOMAIN-MAP row (keep):**

| Feature slug | Domain | kebab · note |
|--------------|--------|--------------|
| `web-rmms-role-gate` | Integration | `integration` · Auth profile cite + Live `job-titles` · seed HAT-*→`QL_HAT` + `NGHIEM-THU` · profile DTO `packageCode`/`roleCaps` · cite peers · MFE `/web-rmms-role-gate` · **cấm** RoleGateController |

→ **GAP-RG-DM-01** kept resolved.

## 2. FormMode ↔ API

| Mode / zone | UI | API | Write | Notes |
|-------------|----|-----|-------|-------|
| RG-00 shell | phone ≤430 | Mobile.Bff only | — | **cấm** web-bff · **cấm** localhost hardcoded in store builds (config) |
| RG-01 profile | Chip/Text RO | **GET auth/profile** (enrich) | — | displayName · jobTitleCode · packageCode · roleCaps |
| RG-01 resolve title | Chip RO | GET `integration/job-titles` | — | name/group from catalog |
| RG-02 seed / Master cite | Dropdown packageHint | GET `job-titles/init-data` · PUT `{id}` | packageHint | HAT-* → `QL_HAT` · **cấm** FE-only enum |
| RG-03a home tiles | Nav gated | roleCaps from profile | — | peer `trang-chu` · visibility only |
| RG-03b hub/shell | Nav/Tab gated | roleCaps | — | peer shell · shared_kit · **không** enqueue |
| RG-03c assign CTA | Button gated | `roleCaps.qlHat` | mở form giao peer | **cấm** MANAGER-RMMS · **cấm** enqueue submit |
| RG-03c assign form | SearchInput/DateTime | peer Incident/Maintenance | Assignee* · DueAt · Note | dueAt TT41 · TZ |
| RG-03d finding Pass/Fail | Button gated | `roleCaps.tuanKiem` | POST peer finding | **không** enqueue tại slug này |
| Nghiệm thu | RO link | `roleCaps.nghiemThu` | — | **cấm** assign / tạo NT từ gate |

### Live / delta endpoints (BFF client paths)

| Id | Method | BFF path (client) | Downstream | Status |
|----|--------|-------------------|------------|--------|
| API-01 | GET | `auth/profile` | Auth + **AuthProfileEnrichMiddleware** merge `integration/users/me` | **Live** enrich · **cấm** invent path |
| API-02 | GET | `integration/job-titles` | JobTitlesController | **Live** |
| API-03 | GET | `integration/job-titles/init-data` | PackageHints + groups | **Live/Enhance** + `QL_HAT` |
| API-04 | GET | `integration/job-titles/search` | SearchItemDto | **Live** |
| API-05 | PUT | `integration/job-titles/{id}` | UpdateJobTitleRequest.packageHint | **Live** · Master cite |
| API-06 | POST/GET | peer Incident assign / Maintenance WO / findings | peer controllers | **Cite** · visibility only · GAP-MOB-ACT-02 |
| API-07 | GET | `integration/users` (assignee SearchInput) | Integration users | **Live** cite |
| — | GET | `integration/users/me` | enrich source only | app **ưu tiên** profile enriched · không duplicate UX |

### API-01: GET auth/profile (+ enrich)

| | |
|--|--|
| Purpose | Profile sau login mang chức danh + package + roleCaps cho visibility native/MFE |
| Permission | JWT staff (self) |
| Tenant | X-Company-Id / company JWT |
| Request | — |
| Response | `jobTitleCode` · `packageCode` · `roleCaps:{ tuanDuong, tuanKiem, nghiemThu, qlHat }` · fullName/userName |
| Source | Auth profile + BFF enrich từ `rmms_users` / job-title resolve |
| Errors | 401 → login · empty → toast · **cấm** alert · **cấm** fake caps |
| Form surfaces | RG-01 · all RG-03 gates |
| Field map | UI `profile.*` / `roleCaps.*` → DTO cùng tên |
| Context | `docs/context/features/web-rmms-role-gate.md` |
| Demo | **N/A** |
| data-import | none |
| Migration | none on profile columns · seed API-SEED |
| BFF | `:5202` · OpenAPI `MobileAuthUser` enrich · **GAP-MOB-BFF-01=no** |
| Persist gate | scalar only · **cấm** `roleCapsJson` |

**roleCaps derive (SSOT — FE không hardcode vượt seed):**

| Cap | Rule |
|-----|------|
| `qlHat` | `packageCode == QL_HAT` · **cấm** suy từ `MANAGER-RMMS` |
| `tuanDuong` | `jobTitleCode` ∈ tuần đường SSOT seed · hoặc dual-cap HAT-* theo PLAN |
| `tuanKiem` | `jobTitleCode` ∈ {`TUAN-KIEM`} (+ legacy alias) |
| `nghiemThu` | `jobTitleCode == NGHIEM-THU` |

### API-03: init-data PackageHints

| | |
|--|--|
| Purpose | Dropdown `seed.packageHint` gồm `QL_HAT` |
| Response | PackageHints += `{ value: QL_HAT, label: QL_HAT }` · giữ MANAGER-RMMS · RMMS-TDTK |
| Migration | allowlist + Seed rows · Dev Step 4b |

### API-SEED: Seed_JobTitleQlHatNghiemThu

| | |
|--|--|
| Purpose | HAT-* → QL_HAT · thêm `NGHIEM-THU` |
| Files | `docs/context/seed/job-title-seed.json` + EF `Seed_JobTitleQlHatNghiemThu` |
| Rows | UPDATE HAT-TRUONG/HAT-PHO PackageHint=`QL_HAT` · INSERT NGHIEM-THU · sync `rmms_users.PackageCode` |
| EF run | **Dev Step 4b only** · SA skip |

## 3. BFF vs API

| Layer | Role |
|-------|------|
| Mobile.Bff `:5202` | Sole mobile entry · Auth rewrite + enrich · JobTitles/Users Mobile controllers |
| RMMS Integration | Owner `job-titles` · `share_a` |
| Auth (Platform) | Login/profile shell |
| web-bff | cite only · **not** Mobile client base |
| Peers | assign / findings / home/shell — **visibility only** this feature |

**Fail:** 401 → login · 4xx toast · missing package → caps false · **cấm** invent API.

## 4. Entity / migration

| Item | Decision |
|------|----------|
| Tables | `rmms_job_titles` · `rmms_users` (existing) |
| New columns / entity / controller | **none** |
| Migration name | **`Seed_JobTitleQlHatNghiemThu`** (data only) |
| DTO | Enhance Auth profile / `MobileAuthUser` · JobTitleInitData PackageHints · **cấm** fork |
| Persist gate | scalar · **cấm** `*RoleCapsJson` |
| EF run | **skip at SA** · Dev Step 4b |

→ **GAP-RG-PROF-01** · **GAP-RG-SEED-01** kept resolved.

## 5. Mobile gaps (SA mobile)

| Gap | Decision |
|-----|----------|
| Offline | Profile/roleCaps: cache last successful `GET auth/profile` for visibility · **cấm** invent offline write · Master PUT requires online |
| GPS | **n/a** (gate visibility · không map pick) |
| Camera upload | **n/a** (peer cam-incident only cite) |
| Push `targetUrl` | **n/a** this slug · peers own deep links |
| GAP-MOB-BFF-01 | **no** — enrich + job-titles live on BFF |
| GAP-MOB-ACT-01/02 | **1 slug** · child assign/finding = peer endpoints · **cấm** nhét submit vào solution này |
| Store (GAP-SA-STORE-01) | No new PII beyond Auth profile · PrivacyInfo/Play already Auth · **cấm** `localhost`/LAN in shipping config · family `1` · **cấm** claim iPad listing |
| Typography / tabs | **cấm** invent font token · tabs=none on gate · shell tabs = shared_kit peer |

## 6. Implement gates (confirm · autoApprove ON)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **required** | API-06 peer assign `dueAt` · UTC persist + local display | `/review-timezone-implement` | **cấm** SlaHours=24 default |
| XCO | **n/a** | Profile = self JWT · không View-by-id cross-company trên RG | `/implement-view-cross-company` | Master job-titles giữ share_a |
| SHARE | **share_a** | `JobTitleEntity` catalog · `ISharedMasterCatalogEntity` | `/implement-shared-table` | AppUser profile fields **tenant_keep** |

AskQuestion (autoApprove): `sa_tz_gate=tz_required` · `sa_xco_gate=xco_na` · `sa_shared_table=share_a` · 2026-11-18T13:20:00.000Z

## 7. FE / native surface (SA contract — Dev implements)

| Zone | Contract |
|------|----------|
| RG-00…03 · DES-MOB-RG-* | Phone ≤430 · dual iOS/Android · **cấm** Write native tại SA |
| Control = controlHint | Profile RO · Dropdown packageHint từ init-data · Buttons gated roleCaps |
| Labels | i18n / LinmCopy · **cấm** hardcode VN mới |
| DES-GRID / LinErpListFilterBar | **N/A** shell |
| Leave | RG-02/RG-03c LeaveConfirmModal · **cấm** native alert/confirm |
| Out | Excel · RoleGateController · SLA 24h · tiền Mục IV · MANAGER→Giao việc · web-bff · sibling enqueue |

## 8. FormType pack (shell)

| Surface | Pattern | Filter bar | Notes |
|---------|---------|------------|-------|
| S-SHELL gate | Mobile full visibility | N/A | RG-01…03 · packKind=shell |
| S-SHEET assign | peer sheet | N/A | dueAt TT41 · cite only |
| Report/export/chart | N/A | — | — |

## 9. Risks / open

| ID | Status |
|----|--------|
| GAP-RG-DM/PROF/SEED | **resolved** (prior + keep) |
| UNCLEAR-RG-NT-CODE | **resolved** |
| GAP-MOB-BFF-01 | **no** |
| GAP-MOB-ACT-* | **no** sibling/submit enqueue |
| UNCLEAR | **none** |

## 10. Handoff → team_lead

| Item | Value |
|------|-------|
| solution_confirm | **approve** |
| APIs | API-01…07 · Seed_JobTitleQlHatNghiemThu |
| FormMode↔API | §2 table |
| TZ/XCO/SHARE | required / n/a / share_a |
| entity/migration | Seed only · no Schema columns · Step 4b Dev |
| Dev slash | `/agent-dev-ios` + `/agent-dev-android` |
| E2E | queued `/agent-qa*` · **cấm** e2e tại SA |
| next | `/agent-team-lead-mobile` khi tới lượt · **GAP-PKT-ROLE-01** stop |

## Version meta

`skillVersion=2026.11.15.2` · `contentHash=sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` · `writtenAt=2026-11-18T13:20:00.000Z` · `taskId=task_d591ceba` · `packKind=shell` · `lane=mobile`
