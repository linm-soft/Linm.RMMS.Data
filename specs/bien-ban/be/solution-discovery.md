# Solution discovery — bien-ban

> Status: **confirmed** · autoApprove ON · `solution_confirm=approve`  
> Standards: api-endpoint · bff-api-structure · company-field · **cấm ERP.*** · **cấm mfeStdUrl**  
> SA detail: `example/sa-api-form-data.md` · mobile: `/agent-sa-mobile`  
> Requires: design **confirmed** · prior compact data_analy/po/design PASS  
> taskId: `task_3701c35d` · skillVersion: `2026.11.18.1`

## 1. Ownership

| Layer | Repo / module |
|-------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` (native · **cấm** mfeStdUrl) |
| **BFF** | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all `MobileApiProxyController` (patrol/**) · **no** feature invent controller |
| **BackendRoot** | `Linm.RMMS.WebService` · **be_repo_confirm=rmms** · DOMAIN **Patrol** · `PatrolPetitionsController` `[Route("api/v1/patrol/petitions")]` |
| Auth | shell Bearer · forward JWT (+ `X-Company-Id` nếu shell) |
| RMMS | `ServiceEndpoints:RmmsApi` → `api/v1/patrol/petitions` |
| DB | **none** this turn — reuse Patrol petitions live · **cấm** new table / invent `api/v1/bien-ban` |

**Cấm** `ERP.Service` / `ERP.Master` · app gọi RMMS host trực tiếp · invent `api/v1/bien-ban` · DbContext trên Mobile.Bff · Write MFE/native ở role SA · Step 4b / migration · export · POST / GET-by-id / journal / finding trên slug list · overwrite peer `web-rmms-bien-ban`.

### Architecture (repo SSOT)

| Concern | Decision |
|---------|----------|
| domain | Đề nghị biên bản · BY-URL `/bien-ban` · BB-01 / DES-MOB-BB-LIST · data-feature cite peer `web-rmms-bien-ban` · BienBanListPage |
| API host | App → Mobile.Bff only · `ApiClient.base = {BffBase}/mobile-bff/api/v1` |
| BFF proxy | catch-all forward JWT → Patrol `GetList` |
| persist | **read-only list** · search debounce → query · **không** invent offline write queue |
| SSOT anti-duplicate | **reuse** live `patrol/petitions` · peer cite only · siblings td-new/tk-new/detail **không** gộp |
| Step 4b / migration | **SKIP** — endpoints **DONE** · Signed list |

## 2. Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | data-import / mock |
|-------------------|-------------|-------------|--------|---------------------|
| BB-01 · DES-MOB-BB-LIST | pageTitle · search · BB-07 btnCreateTd/Tk · card.code/status/kind/route/km/content · EmptyChrome · Toast · guestLogin | GET list + local nav | PetitionDto page | N/A · demo=N/A · **cấm** mock · **cấm** re-scan |
| Empty / error / offline | empty · error+retry · offline toast | network | — | live-only `[]` |
| Guest DES-MOB-BB-GUEST | guestLogin | auth gate | — | → login · **không** list call |

formPattern: **N/A** (search list + CTA pills → child sheets · **không** in-page form) · changeScope: **new_page** · packKind: **list** · thisAction: List BB-01 only

### 1a. controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle «Đề nghị biên bản» | shell title · **không** API field |
| Text search «Tìm mã, tuyến, nội dung…» | query `search` · debounce → GET · ≤120 |
| Button chip btnCreateTd / btnCreateTk (BB-07) | write-nav → `bien-ban-td-new` / `bien-ban-tk-new` · **không** POST |
| List card code/status/kind/route/km/content | PetitionDto bind · tap → `bien-ban-detail` · **không** GET-by-id trên slug |
| EmptyChrome / Toast dual | API/network · **cấm** raw Alert · **cấm** fake rows |
| guestLogin | !auth → login · **không** invent guest API |
| export / status·route chips | **OUT P1** · **cấm** invent |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables | n/a |
| API shape | GET page → petition items[] · search = query scalar |
| Migration | **không** Schema_* · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

## 3. API catalog

Base app path: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix.  
SSOT: `_data-analy/bien-ban-bff-endpoints.md` · bffContentHash `sha256:bien-ban-bff-list-20261119a`

### API-01: GET patrol/petitions

| | |
|--|--|
| Purpose | Load BB-01 cards · search debounce · pull-to-refresh / reload |
| Permission | `[Authorize]` · JWT |
| Tenant | forward `Authorization` · `X-Company-Id` nếu shell |
| Request | `kind=hanh-lang` (**required**) · `search` (optional ≤120) · `page=1` · `pageSize=50` · optional API `status`/`route` = **OUT UI P1** |
| Response | `items[]`/`Items[]`: `id` · `code` · `status` · `kind` · `route` · `kmText` · `content` · page meta `totalCount` optional P2 · **OUT list**: `senderUnit` · `lat`/`lng`/`accuracyM`/`noFace` · `findingId` |
| Errors | offline/5xx → toast + error chrome + retry · empty=`[]` live · **cấm** mock |
| Form surfaces | BB-01 cards · search |
| Field map | card title←code · status badge←status · meta kind/route/km←kind/route/kmText · body←content truncate 120 · nav key←id |
| **gates.tz** | n/a list (no datetime P1 bind) · nếu BE trả timestamp later → display local ICT |
| **gates.xco** | forward header only · **cấm** invent company query |
| **gates.shared** | n/a |
| Context docs | `docs/context/features/bien-ban.md` · peer `web-rmms-bien-ban.md` |
| Demo HTML | N/A · hash skip · **cấm** re-scan |
| Migration | **none** |
| BFF | catch-all → `PatrolPetitionsController.GetList` |

### OUT on this slug (peers only)

| Method | Path | Peer |
|--------|------|------|
| GET | `patrol/petitions/{id}` | `bien-ban-detail` |
| POST | `patrol/petitions` | `bien-ban-td-new` / `bien-ban-tk-new` |
| GET/PUT | `patrol/journal-lines/{id}` | `bien-ban-td-new` |
| GET/PUT | `patrol/findings/{id}` | `bien-ban-tk-new` |

**Cấm** invent `api/v1/bien-ban` · ERP.* · export · DELETE · wire OUT paths trên list.

## 4. Offline / GPS (mobile HARD)

| Concern | Decision |
|---------|----------|
| offline | GET fail → Toast + EmptyChrome/error + retry · **cấm** invent offline write queue · **cấm** fake cache SSOT rows |
| stale | optional last-success memory UI-only · **không** pretend sync |
| GPS | lat/lng **OUT list** · map=none · **cấm** invent GeoJSON · **cấm** fake GPS on cards |
| network | App→Mobile.Bff only · Bearer forward |

## 5. Native dual surface

| Platform | Shell | Zones |
|----------|-------|-------|
| iOS | LargeTitle · search · CTA chips · LazyVStack cards | DES-MOB-BB-LIST · BB-01 · BB-07 · DES-MOB-BB-CARD · DES-MOB-BB-GUEST |
| Android | TopBar · search · CTA chips · Recycler cards | same zone ids |
| kit | LargeTitle/TopBar · search · CTA chips · list card · status badge · EmptyChrome · Toast dual | implement_kit |
| nav | home/Field → list · back → Field · pills → child sheets · card → detail · guest → login | peers enqueue riêng |

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/ios/index.html#BB-01`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/bien-ban/ui/prototype/android/index.html#BB-01`

## 6. Task sketch (TL owns ids)

| Id | Owner | Note |
|----|-------|------|
| T-BB-IOS-01 | iOS | BB-01 shell + search debounce + cards bind API-01 |
| T-BB-IOS-02 | iOS | BB-07 nav + guest gate + empty/error/offline |
| T-BB-AND-01 | Android | same dual |
| T-BB-AND-02 | Android | same dual |
| T-BB-QA-01 | QA | scenarios + e2eQa Maestro (queued `/agent-qa*`) |
| T-BE-* | — | **n/a** · Step 4b SKIP |

## 7. Confirm gate

| Gate | Result |
|------|--------|
| design prior | **confirmed** · contentHash `sha256:bien-ban-design-list-20261120a` |
| data_analy / bff | PASS · `sha256:bien-ban-bff-list-20261119a` · `sha256:bien-ban-analy-list-20261119a` |
| be_repo_confirm | **rmms** |
| solution_confirm | **approve** (autoApprove ON) |
| Step 4b | **SKIP** |
| UNCLEAR | **none** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:33:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-sa-sol-20261120a |
| priorDesignHash | sha256:bien-ban-design-list-20261120a |
| bffContentHash | sha256:bien-ban-bff-list-20261119a |
| status | confirmed |
| taskId | task_3701c35d |
| solution_confirm | approve |
| be_repo_confirm | rmms |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
