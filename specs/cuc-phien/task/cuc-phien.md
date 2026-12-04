# Team lead — Task — cuc-phien (mobile list)

| Field | Value |
|-------|-------|
| feature | `cuc-phien` |
| title | [Mobile] Tuần kiểm — danh sách phiên |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`list`** · `mobile_list_readonly` |
| stack | `native_dual` |
| Feature Kind | Screen list `#sc-cuc-phien` · web peer `CucInspectListPage` / `data-testid=cuc-inspect` · **cấm** Kind B invent / `LinErpListFilterBar` / export / FAB / form CRUD |
| route_confirm | **route_a** — entry `cuc-van-hanh` tile inspect · query `zone`/`from`/`to` → `#sc-cuc-phien` · back pop hub · **cấm** `mfeStdUrl` · **cấm** invent path |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · `yarn e2e-qa-mobile` (sim 6.9" + emulator + Maestro) · **cấm** e2e / `start:std` ở TL/Dev |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `_data-analy/cuc-phien-*` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `po/requirement.md` |
| prior · design | **confirmed** · `handoff/design-compact.md` · dual prototype · contentHash `sha256:5867d2ec…` |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `solution_confirm=approve` · API-01 GET `patrol/sessions` · Step 4b **N/A** · T-BE **n/a** |
| taskId | `task_a37e7969` |
| updatedAt | `2026-11-18T16:05:00.000Z` |
| thisAction | **List Tuần kiểm** `#sc-cuc-phien` only · sibling enqueue **none** · write=— |

**Cấm:** gộp sibling (`tuan-kiem-mo-dot` · detail · sổ) (`GAP-MOB-ACT-01/02`) · invent `GET cuc-phien` / DTO fork · `ERP.*` · WebView HTML · `mfeStdUrl` · `demoItems` · status/coverage chip · Kind B DES-GRID · raw `List` / M3 `NavigationBar` · `scaffold_new` · Step 4b / migration / e2e ở role này.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API | **reuse live** `GET patrol/sessions` · query `patrolType=Tuần kiểm` · `zoneOrgCode` · `fromDate` · `toDate` · `pageSize=500` · max 20 pages · BFF proxy passthrough |
| kit | map dual `ui/html-to-native-map.md` — `LinmTopBar` · Text query strip · `LinmList`/`LinmListRow` · EmptyChrome · `LinmSecondaryButton` · **không** `T-KIT-*` · `kit_missing_confirm` **N/A** |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` |
| Step 4b | **N/A** — endpoint live · migration none · **cấm** `/new-endpoint` / `/database-migration` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Từ `cuc-van-hanh` tile inspect → push `#sc-cuc-phien` / `DES-MOB-CUC-PHIEN` với query zone/from/to (RO strip). Back → hub. Offline = error + retry (cùng GET). **Không** row-nav detail P1. |
| route_b | — không dùng (không deep-link web `/cuc/phien`) |
| route_c | — không dùng |

IA: **1 screen** list · tabs **none** · formPattern **N/A**.

---

## Live gap (TL)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-phien` | **DELTA** — native page chưa ship (web peer live) | **T-IOS-CUC-PHIEN** |
| Android `#sc-cuc-phien` | **DELTA** — native page chưa ship | **T-AND-CUC-PHIEN** |
| `GET patrol/sessions` + Mobile.Bff proxy | **live** (SA) | **reuse** · **cấm** invent |
| Query strip zone·kỳ | entry params RO | bind URL → GET · **cấm** filter bar invent |
| Row title/meta | web ≥16 / 13 | field parity dual |
| Empty / error / retry | LOOKUP | EmptyChrome + retry same GET |
| status / coveragePercent | OUT P1 | **cấm** invent chip |
| New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit list | dual map PASS | Dev **cấm** raw List · **cấm** `T-KIT-*` |

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-CUC-PHIEN | kit | — | **n/a** | — | Kit map dual PASS · **không** giao Dev kit |
| **T-IOS-CUC-PHIEN** | ios | SA · route_a | **pending** | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` | Screen `#sc-cuc-phien` · kit cite map · GET `patrol/sessions` · query RO · empty/error/retry · offline error+retry · **0** demoItems · typography 13/≥16 · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-CUC-PHIEN** | android | SA · route_a | **pending** | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` | Same field/API/DoD dual · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | API-01 live · Step 4b **N/A** · **không** `dotnet build` bắt buộc |
| **T-BE-MIG** | be | — | **n/a** | — | migration **none** |
| T-QA-CUC-PHIEN | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC slug `cuc-phien` · `yarn e2e-qa-mobile` · PNG `qa/store/cuc-phien` · states empty/fail · **cấm** `mfeStdUrl` / web e2e |

**1 action = 1 feature.** Pack formType web Kind B (**T-UI-LIST/FILTER/FORM…**) = **N/A** — `grid_standard=mobile_list_readonly`.

---

## T-IOS-CUC-PHIEN — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-CUC-PHIEN` · `DES-MOB-CUC-PHIEN-FILTER` · `DES-MOB-CUC-PHIEN-ROW` · `EMPTY` · `ERROR` · `#sc-cuc-phien` |
| Pattern | Full list · read-only · **không** Modal/Sheet child · frame proto 390×844 |
| `devSlash` | `/agent-dev-ios` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| title | `LinmTopBar` | **Tuần kiểm** · LOOKUP `dash.inspect` · leading back |
| filterZone | Text strip | zone · from · to · label **13** / value **≥16** · QueryParams RO · **cấm** `LinErpListFilterBar` |
| rowTitle | `LinmListRow` title | `code \|\| route` · ≥16 |
| rowMeta | `LinmListRow` subtitle | `route · plannedDate` · **13** |
| empty | EmptyChrome | LOOKUP |
| error/retry | Text + `LinmSecondaryButton` | retry = same GET |

### API

| Mode | Endpoint | Notes |
|------|----------|-------|
| list | `GET patrol/sessions` | `patrolType=Tuần kiểm` · `zoneOrgCode` · `fromDate` · `toDate` · `pageSize=500` · max 20 pages |
| retry | same | offline → error UI · **cấm** queue · **cấm** demoItems |

### DoD checklist

- [ ] Zones + e2e ids theo `ui/ux-analy.md` / prototype iOS
- [ ] Field parity web peer · status/coverage **OUT**
- [ ] BFF path `mobile-bff/api/v1/patrol/sessions` · **cấm ERP.***
- [ ] Build: `xcodebuild` **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS
- [ ] `implement/ios.md` ghi APIs + debt

---

## T-AND-CUC-PHIEN — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same dual · `#sc-cuc-phien` |
| Pattern | Full list · read-only · **cấm** M3 `NavigationBar` thay kit |
| `devSlash` | `/agent-dev-android` |

### DoD checklist

- [ ] Same kit/API/field/offline DoD as iOS
- [ ] `./gradlew :app:assembleDebug` PASS
- [ ] `implement/android.md` ghi APIs + debt

---

## T-BE-* — n/a

| id | Why |
|----|-----|
| T-BE-API | SA: API-01 live · BFF proxy · **không** gap endpoint |
| T-BE-MIG | entity/migration **none** · Step 4b **N/A** |

---

## T-QA-CUC-PHIEN — handoff note (QA only)

| | |
|--|--|
| `devSlash` | `/agent-qa-mobile` |
| AC | load list · empty · fail+retry · query strip RO · typography · **0** status chip · **0** demoItems |
| e2e | `yarn e2e-qa-mobile` · store PNG · **cấm** TL/Dev chạy e2e |

---

## Handoff next

| Role | Need |
|------|------|
| Dev iOS | `/agent-dev-ios` · **T-IOS-CUC-PHIEN** |
| Dev Android | `/agent-dev-android` · **T-AND-CUC-PHIEN** |
| QA | `/agent-qa-mobile` · **T-QA-CUC-PHIEN** sau dual build PASS |
| Review | sau QA |

## Full paths

- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/STATUS.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/handoff/team_lead-compact.md`
- design map: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/ui/html-to-native-map.md`
- SA: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-phien/be/solution-discovery.md`
- BFF: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-phien-bff-endpoints.md`
