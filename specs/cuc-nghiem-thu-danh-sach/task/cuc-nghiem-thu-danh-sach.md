# TL — Tasks — cuc-nghiem-thu-danh-sach (Cục nghiệm thu · list RO)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu-danh-sach` |
| title | [Mobile] [Cục nghiệm thu] Danh sách nghiệm thu (list RO) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`list` · list RO · **cấm** typed CRUD / FAB |
| packKind | **`list`** (PO + Design + SA confirm · twin shared_action) |
| stack | `native_dual` |
| thisAction | **1** — owner list `#sc-cuc-nghiem-thu-danh-sach` · DES-MOB-ACCEPT-LIST · PH-01..05 · search+pager · live GET · **cấm** Kind B / invent filter / export / FAB / embed detail |
| route_confirm | **route_a** (autoApprove=ON) · hub `cuc-nghiem-thu` → push list · Back → hub · row → `cuc-nghiem-thu-danh-sach-detail` · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · catch-all `patrol/nghiem-thu` · **cấm** invent NT BFF controller |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · BY-URL `/cuc/nghiem-thu/danh-sach` · AcceptListPage · GET `patrol/nghiem-thu` · Step 4b **N/A** · **cấm ERP.*** |
| twin | `hoat-dong-nghiem-thu-danh-sach` = **shared_action** · **cấm** fork |
| sibling | `cuc-nghiem-thu-danh-sach-detail` = **pending_confirm** · row tap nav-only · **cấm** embed |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_887d50e1` · solution_confirm=approve · hash `sha256:5a79ecf10d966ec2…f5f4f6e3` |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_ea4e7af0` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_55b3d3ce` · AC-01..10 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-nghiem-thu-danh-sach-*.md` · `handoff/data_analy-compact.md` · `task_25e4ad79` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_2813dcd9` |
| updatedAt | `2026-11-19T04:05:00.000Z` |

**Cấm:** invent API path · Kind B status/result filter · export · FAB Tạo · typed CRUD · GET `{id}` trên list · ERP.* · mfeStdUrl · demoItems / fake 200 · fork twin · embed detail · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push list `#sc-cuc-nghiem-thu-danh-sach` · back hub · row → detail sibling · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / SearchField / List / Chip / EmptyChrome / Pagination **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — live GET `patrol/nghiem-thu` · entity reuse `rmms_nghiem_thu` · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — BFF catch-all đủ · **cấm** invent NT controller |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `T-BFF=n/a` · `2026-11-19T04:05:00.000Z`.

---

## Tasks (1 action = 1 feature · pack list)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-CUC-NGHIEM-THU-DANH-SACH` | iOS | SA `task_887d50e1` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | List RO PH-01..05 · GET `patrol/nghiem-thu` (?search&page&pageSize=20) · bind card · empty/error/retry · pager · row→detail · back hub |
| `T-AND-CUC-NGHIEM-THU-DANH-SACH` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual list · same zones · same GET · same nav |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-CUC-NGHIEM-THU-DANH-SACH` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-01..10 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CUC-NGHIEM-THU-DANH-SACH`) → `/agent-dev-android` (`T-AND-CUC-NGHIEM-THU-DANH-SACH`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| hub `cuc-nghiem-thu` tile | `#sc-cuc-nghiem-thu-danh-sach` | iOS/Android navigation push list owner |
| Back | `cuc-nghiem-thu` | BackButton / onBack · useActivityBase |
| row tap | `cuc-nghiem-thu-danh-sach-detail` | nav-only · sibling pending_confirm · **cấm** embed |
| twin `hoat-dong-nghiem-thu-danh-sach` | shared_action | **cấm** fork / duplicate screen |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native · **cấm** Kind B filter chrome.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone / id | controlHint | notes |
|-----------|-------------|-------|
| pageTitle | Text / NavTitle | LOOKUP `accept.title` · «Nghiệm thu» · PH-01 |
| navBack | BackButton | → `cuc-nghiem-thu` |
| searchInput | SearchField | PH-02 · placeholder «Tìm mã / tuyến / kết quả» · GET `search` |
| searchBtn | TextButton | «Tìm» · submit page=1 |
| listHost + rows | List / Text / Chip | PH-03 · code · route · status · result · km · ẩn empty · chainage |
| empty/error/retry | EmptyChrome / Text / SecondaryButton | PH-04 |
| pager* | IconButton / Text | PH-05 · «Trang {page}/{total}» · pageSize=20 |

Screen id: `DES-MOB-ACCEPT-LIST` · `DES-MOB-ACCEPT-SEARCH` · `DES-MOB-ACCEPT-CARD` · `DES-MOB-ACCEPT-PAGER` · `data-testid=cuc-nghiem-thu-danh-sach` · `#sc-cuc-nghiem-thu-danh-sach` · PH-01..05.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/ios/index.html#sc-cuc-nghiem-thu-danh-sach`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-nghiem-thu-danh-sach/ui/prototype/android/index.html#sc-cuc-nghiem-thu-danh-sach`  
peerStdUrl=— · states: `?empty=1` · `?fail=1` · `?loading=1` · `#guest` · tabs: none.

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| List | GET `patrol/nghiem-thu` | query `search` · `page` · `pageSize=20` · BFF catch-all |
| OUT | invent path · Kind B · export · GET `{id}` on list · init-data · files · CRUD · ERP · NT BFF controller | **cấm** |

FormMode: List RO only · Create/Edit n/a · Offline: error+retry · **cấm** demoItems / fake 200.

**Cấm** invent API · **cấm** ERP.*.

---

## Source map

### T-IOS-CUC-NGHIEM-THU-DANH-SACH

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | new list feature under Presentation (owner slug) · View + ViewModel |
| Nav | wire hub → list · back hub · row → detail sibling |
| Twin | `hoat-dong-nghiem-thu-danh-sach` shared_action · **cấm** fork |
| Data | GET `patrol/nghiem-thu` via Mobile.Bff · bind §B fields · ẩn empty · chainage helper |
| States | loading · empty · error+retry · pager · **cấm** demoItems |
| ssot.zones | DES-MOB-ACCEPT-LIST · PH-01..05 · `#sc-cuc-nghiem-thu-danh-sach` |
| Build (Dev) | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **cấm** TL chạy |

### T-AND-CUC-NGHIEM-THU-DANH-SACH

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose list parity · same zones · same GET · same nav |
| Nav | same route_a matrix |
| Data | same GET contract · **cấm** invent API |
| ssot.zones | same as iOS |
| Build (Dev) | emulator · **cấm** TL chạy |

### T-BE / T-BFF / T-KIT

**N/A** — live GET · BFF catch-all · kit_skip=yes · Step 4b **N/A** · migration none · entity reuse `rmms_nghiem_thu`.

---

## Acceptance (cite PO AC-01..10)

1. AC-01 hub `cuc-nghiem-thu` → list mở.
2. AC-02 GET `patrol/nghiem-thu` bind card (code/route/status/result/km).
3. AC-03 search → page=1 · refresh list.
4. AC-04 empty chrome khi 0 item.
5. AC-05 error + retry (offline / fail) · **cấm** fake 200.
6. AC-06 pager pageSize=20 · «Trang {page}/{total}».
7. AC-07 row → detail sibling nav-only.
8. AC-08 Back → hub.
9. AC-09 **không** FAB / Kind B filter / export / CRUD.
10. AC-10 dual iOS+Android parity PH-01..05.

---

## DoR checklist (TL)

- [x] prior data_analy / po / design / sa = confirmed · compact read
- [x] task MD T-IOS / T-AND / T-BE(n/a) assigned
- [x] route_confirm=route_a · ios/android repo reuse · kit_skip=yes
- [x] team_lead-compact.md ≤5KB
- [x] STATUS patch · phase team_lead → confirmed · Dev pending
- [x] **cấm** implement / e2e / Step 4b / yarn build ở TL

## Handoff → Dev

1. `/agent-dev-ios` · `T-IOS-CUC-NGHIEM-THU-DANH-SACH` · write `implement/ios.md`
2. `/agent-dev-android` · `T-AND-CUC-NGHIEM-THU-DANH-SACH` · write `implement/android.md`
3. Must: dual list PH-01..05 · live GET · search/pager/empty/retry · row→detail · back hub
4. Must not: invent API · Kind B · FAB · CRUD · ERP · mfeStdUrl · demoItems · twin fork · Step 4b · e2e ở TL
