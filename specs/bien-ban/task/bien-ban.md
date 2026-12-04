# TL — Tasks — bien-ban (Đề nghị biên bản · list)

| Field | Value |
|-------|-------|
| feature | `bien-ban` |
| title | [Mobile] [Tuần tra] -> Đề nghị biên bản |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design + SA confirm · **cấm** typed CRUD / sổ 07 / invent API) |
| stack | `native_dual` |
| thisAction | **List BB-01 only** · LargeTitle · search debounce GET · BB-07 CTA pills (write-nav siblings) · cards → detail nav · guest → login · empty/loading/error live-only · **cấm** gộp `bien-ban-td-new` / `bien-ban-tk-new` / `bien-ban-detail` (`GAP-MOB-ACT-01/02`) |
| route_confirm | **route_a** (autoApprove=ON) · Tab **field** · PatrolHome quick `bien-ban` → **push** `#BB-01` `DES-MOB-BB-LIST` · back → Field · pack `tabs: none` · shell Tab **giữ** · deep link **n/a** P1 |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy · **cấm** local `BienBanController` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · `GET api/v1/patrol/petitions` **LIVE** · Step 4b **SKIP** · **cấm ERP.*** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_3701c35d` · solution_confirm=approve · contentHash `sha256:bien-ban-sa-sol-20261120a` · be_repo=rmms |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `task_0e84aa3f` · design_confirm=approve · contentHash `sha256:bien-ban-design-list-20261120a` |
| prior · po | **confirmed** · `po/requirement.md` · `task_e4e094a0` · Device AC dual |
| prior · data_analy | **confirmed** · `_data-analy/bien-ban-*` · analyHash `sha256:bien-ban-analy-list-20261119a` · bffContentHash `sha256:bien-ban-bff-list-20261119a` · **no rescan** |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| taskId | `task_09fbd5e5` |
| updatedAt | `2026-11-20T02:40:00.000Z` |

**Cấm:** gộp sibling create/detail · invent `api/v1/bien-ban` / ERP.* · POST/GET-by-id / journal/finding trên list · export / status-route chips P1 · GPS/map trên list · mock rows khi BFF live · system alert · `mfeStdUrl` · gộp iOS+Android 1 task id · Step 4b / migration / e2e ở TL · implement native code ở TL.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — Field / PatrolHome quick `bien-ban` → push list · không tab mới · không deep link P1 |
| `kit_skip` / kit_missing | LargeTitle/TopBar · Search · CTA chips · list card · status badge · EmptyChrome · Toast dual · `kit_missing_confirm=implement_kit` (Design) · **cấm** invent kit ngoài map |
| `T-BE-*` | **n/a** — GET petitions **LIVE** · Step 4b **SKIP** · **cấm** TL `/new-endpoint` |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all đủ `patrol/petitions` |
| `T-HUB-WIRE` | **folded** vào `T-BB-IOS-02` + `T-BB-AND-02` · **không** id riêng |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Tab **field** · PatrolHome · add/wire quick id `bien-ban` (title «Đề nghị biên bản») → **push** `#BB-01` `DES-MOB-BB-LIST`. Back → Field. BB-07 `btnCreateTd` → nav sibling `bien-ban-td-new` (stub OK nếu peer chưa ship). BB-07 `btnCreateTk` → `bien-ban-tk-new`. Card press → `bien-ban-detail` + id. Pack `tabs: none` · shell Tab **giữ**. Deep link **n/a** P1. |
| route_b / route_c | — không dùng |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=implement_kit` · `T-BE=n/a` · `2026-11-20T02:40:00.000Z`.

---

## Live gap (TL audit 2026-11-20 / `task_09fbd5e5`)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#BB-01` BienBan | **MISSING** — không `Presentation/Features/BienBan/*` | **T-BB-IOS-01** |
| Android `#BB-01` | **MISSING** — không `presentation/feature/bienban/*` | **T-BB-AND-01** |
| Field / PatrolHome entry | **DELTA** — `PatrolHomeModels.quickActions` **không** có `bien-ban` · unknown → toast stub | **T-BB-IOS-02** / **T-BB-AND-02** — add quick + push |
| `GET patrol/petitions?kind=hanh-lang` | BE `PatrolPetitionsController` **LIVE** · Mobile.Bff catch-all · app client **MISSING** | bind trong T-BB-IOS-01 / T-BB-AND-01 · **cấm** invent path |
| POST / GET by id / journal | domain có · **OUT** list P1 | **cấm** bind trên list |
| Empty / error / loading / guest | kit dual map | reuse · live-only `[]` · toast/retry offline · **cấm** fake rows |
| Kit LargeTitle/Search/CTA/Card/Toast | Design dual map | reuse · **cấm** `T-KIT-*` riêng trừ gap map |
| New BE endpoint / Schema / BienBanController | **không** | **T-BE-*** = **n/a** · Step 4b **SKIP** |
| Sibling td-new / tk-new / detail | STATUS draft · enqueue riêng | write-nav only · **cấm** start (`GAP-MOB-ACT-06`) |

---

## Tasks (1 action = 1 feature)

| id | platform | deps | skills | summary |
|----|----------|------|--------|---------|
| `T-BB-IOS-01` | iOS | SA confirmed · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` · `/ios-new-screen` | Ship `DES-MOB-BB-LIST` `#BB-01` · GET list(+search) · cards · BB-07 UI · states · guest gate |
| `T-BB-IOS-02` | iOS | T-BB-IOS-01 | `/agent-dev-ios` | Wire Field quick `bien-ban` → push · BB-07 / card → sibling routes (write-nav) · ReleaseFlags nếu cần |
| `T-BB-AND-01` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` · `/android-new-screen` · `/android-new-api-call` | Compose parity dual · same BFF/offline |
| `T-BB-AND-02` | Android | T-BB-AND-01 | `/agent-dev-android` | Wire PatrolHome quick → navigate `bien-ban` · CTA/card write-nav |
| `T-BE-*` | BE | — | — | **N/A** · GET LIVE · Step 4b SKIP · **cấm** invent |
| `T-BFF-*` | — | — | — | **N/A** · proxy catch-all |
| `T-KIT-*` | — | — | — | **N/A** · kit reuse map Design |
| `T-BB-QA-01` | QA | T-BB-IOS-* · T-BB-AND-* | `/agent-qa-mobile` | Maestro slug `bien-ban` · `yarn e2e-qa-mobile` · store `qa/store/bien-ban` · **chỉ** `/agent-qa*` |

**Serial Dev:** `/agent-dev-ios` (`T-BB-IOS-01` → `T-BB-IOS-02`) → `/agent-dev-android` (`T-BB-AND-01` → `T-BB-AND-02`) · **cấm** 1 file task gộp hai nền · **cấm** enqueue sibling · **cấm** Step 4b ở Dev P1.

---

## Source map (cite live paths)

### T-BB-IOS-01

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/BienBan/*` — LargeTitle · search · BB-07 pills · cards · empty/error/loading · guest · **cấm** WebView HTML |
| Router | `App/AppRouter.swift` — `navigationDestination` dưới Field/PatrolHome stack |
| Use cases | **NEW** `FetchBienBanPetitionsUseCase` (hoặc peer tên) → `GET patrol/petitions?kind=hanh-lang&search=&page=&pageSize=` |
| HTTP / Repo | extend `ApiClient` + `Patrol`/`Petition` repository · **cấm** invent `bien-ban` path |
| Mapper | code/status/kind/route/km/content · status badge · **cấm** fake rows |
| Toast / empty | kit dual · offline toast/retry · **cấm** `UIAlertController` |
| DI | `App/AppContainer.swift` |
| ssot.zones | `DES-MOB-BB-LIST` · `DES-MOB-BB-CARD` · `DES-MOB-BB-GUEST` · `#BB-01` · `#BB-07` |
| kit | LargeTitle/TopBar · Search · CTA chips · List card · status badge · EmptyChrome · Toast · typography cite `ui/html-to-native-map.md` |
| BFF | `{BffBase}/mobile-bff/api/v1/patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` · **cấm** fake 200 |

### T-BB-IOS-02

| Area | Path |
|------|------|
| Entry | `Domain/Entities/PatrolHomeModels.swift` — add `PatrolQuickAction(id: "bien-ban", …)` · `PatrolHomeViewModel.handleQuick` + `setOpenBienBan` · `AppRouter` wire `showBienBanFromField` |
| CTA / card | BB-07 → navigate sibling routes (stub toast OK nếu peer chưa ship) · card → `bien-ban-detail` + id · **cấm** implement sibling screens |
| Flags | `App/ReleaseFlags.swift` — `allowsPatrolQuick("bien-ban")` nếu pattern yêu cầu |

### T-BB-AND-01 / T-BB-AND-02

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `app/src/main/java/org/linmsoft/rmms/presentation/feature/bienban/*` |
| Entry | `presentation/feature/patrolhome/*` — quick `bien-ban` → `navController.navigate("bien-ban")` |
| API | Retrofit `@GET("patrol/petitions")` · query `kind=hanh-lang` · same dual contract |
| Nav CTA/card | write-nav siblings · **cấm** gộp implement |

### T-BB-QA-01 (cite only)

| Area | Path |
|------|------|
| scenarios | `specs/bien-ban/qa/scenarios.md` (QA viết) |
| store | `specs/bien-ban/qa/store/bien-ban/CAPTURE.md` |
| run | `yarn e2e-qa-mobile` · **cấm** TL chạy |

---

## API contract (list only)

| Method | Path | Notes |
|--------|------|-------|
| GET | `patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` | **IN** · API-01 |
| POST | `patrol/petitions` | **OUT** list |
| GET | `patrol/petitions/{id}` | **OUT** list · sibling detail |
| — | invent `api/v1/bien-ban` · ERP.* · export · journal/finding | **OUT** |

Offline: GET fail → toast + retry · **cấm** invent offline queue / fake cache SSOT · GPS lat/lng **OUT** list.

---

## Dev handoff order

1. `/agent-dev-ios` — `T-BB-IOS-01` rồi `T-BB-IOS-02`
2. `/agent-dev-android` — `T-BB-AND-01` rồi `T-BB-AND-02`
3. `/agent-qa-mobile` — `T-BB-QA-01` (e2eQa queued)

**Peers enqueue (không start):** `bien-ban-td-new` · `bien-ban-tk-new` · `bien-ban-detail`.

---

## DoR team_lead

- [x] route_confirm=route_a · ios/android repo reuse
- [x] T-BB-IOS-01..02 · T-BB-AND-01..02 · T-BE n/a · T-BB-QA-01
- [x] Live gap audited · Step 4b SKIP
- [x] compact `handoff/team_lead-compact.md`
- [x] **cấm** implement code / e2e ở role này

| Field | Value |
|-------|-------|
| contentHash | `sha256:bien-ban-tl-task-20261120a` |
| skillVersion | `2026.11.18.1` |
| status | **confirmed** |
