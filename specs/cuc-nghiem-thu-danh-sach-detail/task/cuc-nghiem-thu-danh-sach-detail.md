# TL — Tasks — cuc-nghiem-thu-danh-sach-detail (Cục · Nghiệm thu · detail RO)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| title | [Mobile] [Cục] -> Nghiệm thu danh sách (detail RO) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`sheet` · RO detail hide-null · **cấm** typed CRUD |
| packKind | **`sheet`** (PO + Design + SA confirm · twin share pending_confirm) |
| stack | `native_dual` |
| thisAction | **1** — owner sheet `#sc-cuc-nghiem-thu-danh-sach-detail` · DES-MOB-ACCEPT-DETAIL · PH-10 · **cấm** gộp list/CRUD/scores/media |
| route_confirm | **route_a** (autoApprove=ON) · list `cuc-nghiem-thu-danh-sach` row → push detail + `id` · back pop list · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · **giữ** `patrol/nghiem-thu/{id}` · **cấm** invent `api/v1/cuc-nghiem-thu-danh-sach-detail` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · NghiemThuController · **cấm ERP.*** · Step 4b **N/A** |
| twin | `hoat-dong-nghiem-thu-danh-sach-detail` = **shared_action reuse** · pending_confirm · **cấm** fork / auto-start twin |
| parent | `cuc-nghiem-thu-danh-sach` list row → detail · back pop list |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_d0578a1b` · solution_confirm=approve |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_2b1589a3` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_aaf283e4` · AC-CNTDD-01..10 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-nghiem-thu-danh-sach-detail-*.md` · `handoff/data_analy-compact.md` · `task_29587222` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_7130b973` |
| updatedAt | `2026-11-19T04:50:00.000Z` |

**Cấm:** invent API path · ERP.* · mfeStdUrl · typed CRUD / write / export / scores / media · mock detail (GAP-MOB-REAL-02) · fork twin · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL · embed list.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push từ list row → `#sc-cuc-nghiem-thu-danh-sach-detail` + Guid/string `id` · back list · twin share surface · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / DetailField / DateText / EmptyState / SecondaryButton / Progress **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GET `patrol/nghiem-thu/{id}` live · entity `rmms_nghiem_thu` reuse · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all proxy đủ · **cấm** NT BFF controller mới |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T04:50:00.000Z`.

---

## Tasks (1 action = 1 feature · pack sheet)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL` | iOS | SA `task_d0578a1b` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | Sheet RO PH-10 · GET by id · hide-null 14 fields · empty/error+retry · auth · back list · twin reuse |
| `T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual sheet · same API · same zones · hide-null |
| `T-SHARED-CUC-NGHIEM-THU-DANH-SACH-DETAIL` | shared cite | T-IOS · T-AND | Dev dual | DTO/bind map GET `patrol/nghiem-thu/{id}` · km derived · dates ICT · **cấm** invent fields |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-CUC-NGHIEM-THU-DANH-SACH-DETAIL` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-CNTDD-01..10 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL`) → `/agent-dev-android` (`T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| `cuc-nghiem-thu-danh-sach` list row | `#sc-cuc-nghiem-thu-danh-sach-detail` + `id` | iOS/Android navigation push detail owner · BY-URL cite `/cuc/nghiem-thu/danh-sach/:id` (web) |
| Back | `cuc-nghiem-thu-danh-sach` list | BackButton / onBack pop |
| thiếu / invalid id | EmptyChrome miss · **cấm** GET | no invent mock |
| twin `hoat-dong-nghiem-thu-danh-sach-detail` | same detail surface | **shared_action reuse** · pending_confirm · **cấm** fork / auto-start |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native · **cấm** write/export/scores/media.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone | controlHint | notes |
|------|-------------|-------|
| NAV pageTitle/navBack | NavTitle / BackButton | Chi tiết nghiệm thu · list pop · `#i-chevron-left` |
| FIELDS code/template/route/km | DetailField RO | hide-null · km = chainage derived |
| FIELDS status/result/resultNote | DetailField RO | hide-null |
| FIELDS inspectedAt/workStarted/workEnded | DateText RO | ICT |
| FIELDS assignee/zone/fieldInfo/note | DetailField RO | coalesce name\|\|code |
| EMPTY / LOADING | EmptyState / Progress / SecondaryButton | emptyMiss · errorToast · btnRetry · loading |

Screen id: `DES-MOB-ACCEPT-DETAIL` · `data-testid=cuc-nghiem-thu-danh-sach-detail` · `#sc-cuc-nghiem-thu-danh-sach-detail` · PH-10.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach-detail`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach-detail/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach-detail`  
States: loading · emptyMiss · error+retry · hide-null · peerStdUrl=— · tabs: none · map: none · FormMode=sheet RO only · demo=N/A

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| GetById | `GET patrol/nghiem-thu/{id}` | BFF `mobile-bff/api/v1` proxy · PathParam id · RO · View only |
| Bind | 14 fields hide-null | code · template · route · km · status · result · resultNote · inspectedAt · workStarted · workEnded · assignee · zone · fieldInfo · note |
| Refresh / Retry | same GET | fail/404/null → EmptyChrome+retry · **cấm** mock / demoItems / fake 200 |
| OUT | POST/PUT/DELETE · invent feature path · list GET on detail · init-data · files · scores/media UI · ERP · NT BFF controller | **cấm** |

**FormMode↔API:** View RO → GET by id · Create/Edit n/a · write=none.  
**TZ/XCO/SHARE:** tz_display · xco_na · share_na.  
**Cấm** invent `api/v1/cuc-nghiem-thu-danh-sach-detail` · **cấm** ERP.*.

---

## Source map

### T-IOS-CUC-NGHIEM-THU-DANH-SACH-DETAIL

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | new sheet detail under Presentation (owner slug) · View + ViewModel |
| Nav | wire list row tap → detail + id · back pop list · auth gate reuse |
| Twin | reuse same detail action/surface với `hoat-dong-nghiem-thu-danh-sach-detail` · **cấm** duplicate fork |
| API | GET `patrol/nghiem-thu/{id}` · thiếu id → no GET · hide-null · km derived · dates ICT |
| States | loading · emptyMiss · error+retry · **cấm** mock |
| Artifacts | `implement/ios.md` · e2e slug queued QA |

### T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose sheet parity · same zones / testids |
| Nav | same route_a · back list |
| API / States | same as iOS · dual chrome PH-10 |
| Artifacts | `implement/android.md` |

### T-SHARED-CUC-NGHIEM-THU-DANH-SACH-DETAIL

| Area | Path / note |
|------|-------------|
| Bind | field map từ control-hint / real-data · hide-null 14 |
| Cite | SA solution · design html-to-native-map · **cấm** invent DTO keys |

---

## AC map (PO · cite · Dev/QA)

| AC | Dev must | QA |
|----|----------|-----|
| AC-CNTDD-01..10 | dual · auth · miss/empty/error+retry · hide-null · km/dates ICT · twin reuse · no write/export/scores | `/agent-qa-mobile` after Dev PASS |

---

## DoR / handoff

| Check | Result |
|-------|--------|
| Prior data_analy / po / design / sa | **confirmed** · compact exists · UNCLEAR none |
| task MD + T-IOS / T-AND / T-SHARED | **PASS** |
| route_confirm / kit_skip / T-BE / T-BFF | route_a · kit_skip · n/a |
| compact handoff | `handoff/team_lead-compact.md` |
| Next | `/agent-dev-ios` → `/agent-dev-android` · then `/agent-qa-mobile` (e2e queued) |
| TL stop | **GAP-PKT-ROLE-01** · **cấm** implement / e2e / Step 4b |

---

## Cấm (TL)

- implement native / BFF / BE code
- yarn build / e2e / start:std / Step 4b / migration
- invent API · ERP.* · mfeStdUrl · mock detail · scores/media UI · twin fork
- start Dev/QA trong cùng task TL
