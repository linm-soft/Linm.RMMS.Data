# Team lead — Task — cong-viec (mobile list · Danh sách công việc · VN `/cong-viec`)

| Field | Value |
|-------|-------|
| feature | `cong-viec` |
| title | [Mobile] Danh sách công việc (`/cong-viec`) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (list GV-W · filter sheet+orgBand · cards · hub qlHat · peer icons · **cấm** typed CRUD / export) |
| packKind | **`list`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **list** · `GV-W` / `WORK-L` · `DES-MOB-CV-LIST` · **cấm** Kind A–G web / Grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — Home tile «Công việc» + shell Work tab → push/root **`/cong-viec`** `GV-W` · back → `trang-chu` · hub qlHat → assign embed / sibling · card → detail (toast P1) · peer icons → siblings · **cấm** `mfeStdUrl` / Modal route |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **path** (repos đã có · **không** `scaffold_new`) |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **path** (repos đã có · **không** `scaffold_new`) |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cong-viec` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/cong-viec-*` · compact `handoff/data_analy-compact.md` · `task_fb2905fb` |
| prior · po | **confirmed** · `po/requirement.md` · compact `handoff/po-compact.md` · AC-CV-01..18 · `task_d402cb21` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual GV-W · `design_confirm=approve` · `kit_missing_confirm=implement_kit` · `task_05bc0753` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · `be_repo_confirm=Linm.RMMS.WebService` · Step 4b **SKIP** · compact `handoff/sa-compact.md` · `task_a74ee244` |
| taskId | `task_c6f65e40` |
| updatedAt | `2026-11-20T04:35:00.000Z` |
| contentHashPrior | `sha256:cong-viec-sa-list-20261120a` |
| contentHash | `sha256:cong-viec-tl-task-20261120a` |
| thisAction | **List GV-W** only · GET `maintenance/work-orders` + filter query · sheet+orgBand · search · hub qlHat · peer-nav siblings · **cấm** gộp detail/tien-do/nhat-ky/trao-doi/uoc-luong/van-de · **cấm** invent `api/v1/cong-viec` |

**Cấm:** gộp siblings in-scope (`GAP-F-CV-04` / `GAP-MOB-ACT-*`) · invent `api/v1/cong-viec` / `CongViecController` / ERP.* · export · POST progress/comments/create trên slug · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw product chrome · hardcode cards khi GET OK · demo/mock ship · start sibling `pending_confirm` · `scaffold_new` · Step 4b / migration · TL e2e / `yarn build` / `yarn start:std` · Write native code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all Maintenance |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP **Maintenance** · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |
| API P1 | `GET maintenance/work-orders?page=1&pageSize=50` (+ search/routeName/fromDate/toDate/group/incidentId/status/overdue · default today ICT) · `GET integration/road-routes/search` · opt `GET maintenance/work-orders/init-data` (P2) |
| kit | Design `kit_missing_confirm=implement_kit` · LargeTitle/TopBar · orgBand · SearchField · HubRow · ListCard · IconButton · BottomSheet · Empty/Toast · map `ui/html-to-native-map.md` · **không** `T-KIT-*` riêng |
| peer | `mnt-list` · `web-rmms-work` · CTX cite · **không** overwrite peer STATUS |
| scaffold | repos **đã có** · **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **SKIP / N/A** — reuse live Maintenance GET · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: Home «Công việc» + shell Work tab → surface VN **`/cong-viec`** · `#GV-W` / `WORK-L` · `DES-MOB-CV-LIST`. Back → `trang-chu`. Trailing **Lọc** → `filter.sheet` (Apply → GET query) · orgBand summary · SearchField debounce. HubRow **Giao việc xử lý** (qlHat only) → `?mode=assign` in-slug embed (**không** list DoD primary). Card → `cong-viec-detail` (toast P1). Peer icons act.* → siblings (toast P1). Tab shell **giữ**. Deep link VN **`/cong-viec`**. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab mới) |

IA lock:

```
(auth) Login → Tab shell
  Trang Chủ → tile «Công việc» ─┐
  shell Work tab ────────────────┼→ /cong-viec GV-W DES-MOB-CV-LIST  ← this pack
      ← back trang-chu
      → filter.sheet + orgBand + search → GET maintenance/work-orders
      → hubAssign qlHat = ?mode=assign embed (không primary DoD)
      → card = cong-viec-detail (toast P1)
      → act.* = siblings (toast P1)
  Tab shell giữ
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm=path` · `android_repo_confirm=path` · `route_confirm=route_a` · `version_mismatch_action=recheck_new` · `2026-11-20T04:35:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS Work / cong-viec list | **GAP** — native list GV-W chưa ship theo Design dual | **T-CV-IOS-01..04** = new_page `/cong-viec` · a11y `#GV-W`/`WORK-L` · kit map |
| Android Work / cong-viec list | **GAP** — dual same | **T-CV-AND-01..04** |
| `GET maintenance/work-orders` | BE + BFF **live** (SA) | **reuse** · bind query filter · **cấm** invent cong-viec path |
| `GET integration/road-routes/search` | BFF/BE live (SA) | filter sheet route typeahead · **reuse** |
| init-data | opt P2 | không block P1 DoD |
| Empty / offline | live-only `[]` + toast/retry · **cấm** fake rows | SA gates |
| Sibling detail/tien-do/nhat-ky/trao-doi/uoc-luong/van-de | `pending_confirm` | toast P1 / peer-nav · **cấm** start packs |
| New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit | Design `implement_kit` | Dev map kit · **cấm** `T-KIT-*` task riêng |

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-CV | kit | — | **n/a** | — | `kit_missing_confirm=implement_kit` · Dev map kit trong T-CV-* · **không** giao kit task riêng |
| **T-CV-IOS-01** | ios | SA · route_a | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` | Shell/route VN `/cong-viec` · `#GV-W`/`WORK-L` · LargeTitle «Danh sách công việc» · trailing Lọc · back `trang-chu` · cite peer mnt-list · **cấm** invent folder thừa |
| **T-CV-IOS-02** | ios | T-CV-IOS-01 | pending | **`/agent-dev-ios`** | `filter.sheet` + orgBand + SearchField debounce · Apply → GET query · road-routes/search · filter persist · default today ICT |
| **T-CV-IOS-03** | ios | T-CV-IOS-01 | pending | **`/agent-dev-ios`** · `/ios-new-api-call` | Cards bind WorkOrderDto · empty/error/offline live-only + `LinmToast`/retry · **cấm** mock · **cấm** UIAlert |
| **T-CV-IOS-04** | ios | T-CV-IOS-01 | pending | **`/agent-dev-ios`** | Hub qlHat · card → detail · act.* peer-nav siblings (toast P1) · `?mode=assign` embed không list DoD · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad Pro 13" M5) PASS · `implement/ios.md` |
| **T-CV-AND-01** | android | SA · route_a | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` | Same shell/route dual · `testTag("GV-W")` |
| **T-CV-AND-02** | android | T-CV-AND-01 | pending | **`/agent-dev-android`** | Same filter sheet+orgBand+search + query · Material chrome OK |
| **T-CV-AND-03** | android | T-CV-AND-01 | pending | **`/agent-dev-android`** · `/android-new-api-call` | Same cards/empty/offline · **cấm** AlertDialog |
| **T-CV-AND-04** | android | T-CV-AND-01 | pending | **`/agent-dev-android`** | Same hub + peer-nav · `./gradlew :app:assembleDebug` PASS · `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Maintenance GET · **cấm** invent cong-viec |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · TZ display-local/filter-ICT · XCO/SHARE n/a |
| **T-CV-QA-01** | qa | T-CV-IOS-* · T-CV-AND-* | pending | `/agent-qa-mobile` | AC-CV-01..18 · zones GV-W · `yarn e2e-qa-mobile` · store `qa/store/cong-viec` · **cấm** e2e ở TL |

**1 action = 1 feature `cong-viec`.** Serial Dev: iOS → Android (cùng field/API). Sibling giữ `pending_confirm` — **cấm** auto start.

---

## T-CV-IOS-01 — shell / route / chrome

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-CV-LIST` · `GV-W` · `WORK-L` · `DES-MOB-TABBAR` |
| Pattern | List tab-root / push · **không** Modal route |
| `devSlash` | `/agent-dev-ios` |

### Scope

1. VN owner `/cong-viec` · screen id `#GV-W` / zone `WORK-L`.
2. Chrome: LargeTitle **Danh sách công việc** · trailing Lọc · SearchField · orgBand.
3. Entry Home + shell Work · back → `trang-chu`.
4. Cite peer `mnt-list` / `web-rmms-work` — **không** overwrite.

### OUT

invent tab · `mfeStdUrl` · `UIAlert` · fork ERP.

---

## T-CV-IOS-02 — filter sheet + orgBand + search

### Scope

1. `filter.sheet` bottom sheet: search · route (road-routes/search) · fromDate/toDate · group · incidentId · status · overdue · Apply.
2. orgBand: `page.summary` / group band.
3. SearchField debounce → GET `search`.
4. Apply → GET `maintenance/work-orders` query · filter persist in-session · default today ICT.

### OUT

export · invent filter API · ERP.*.

---

## T-CV-IOS-03 — cards + empty/offline

### Scope

1. Card bind WorkOrderDto: title · org · facts · status (Design inventory).
2. Appear GET live · empty `[]` → EmptyChrome · fail/offline → toast + retry · screen **vẫn mở**.
3. **Cấm** demo/mock cards khi ship · **cấm** invent PlaceName/OrgName.

### OUT

POST progress/comments · invent cache SSOT · fake GET 200.

---

## T-CV-IOS-04 — hub + peer-nav + build

### Scope

1. HubRow **Giao việc xử lý** — qlHat only · `?mode=assign` embed (**không** primary list DoD).
2. Card tap → `cong-viec-detail` + Id (toast P1 nếu chưa ship).
3. act.* icons → `cong-viec-trao-doi` / `cong-viec-tien-do` / `cong-viec-nhat-ky` / `uoc-luong` (toast P1).
4. Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · `implement/ios.md`.

### OUT

start sibling packs · e2e ở Dev trừ khi role QA · watchOnly block list.

---

## T-CV-AND-01..04 — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng iOS · `testTag("GV-W")` · frame Design Android |
| Pattern | List · bottom sheet filter · Material chrome OK |
| `devSlash` | `/agent-dev-android` |

Cùng field/API/DoD dual với T-CV-IOS-01..04.  
DoD build: `./gradlew :app:assembleDebug` PASS · `implement/android.md`.  
**Cấm** AlertDialog.

---

## T-BE-* — n/a

| id | Why |
|----|-----|
| T-BE-API | SA: Step 4b **SKIP** · GET work-orders + road-routes live · **cấm** invent cong-viec |
| T-BE-MIG | entity/migration **none** · TZ/XCO/SHARE per SA |

---

## QA handoff (queued)

- AC: AC-CV-01..18 (PO) · zones GV-W · WORK-L · filter.sheet · orgBand · hub · cards · act.*
- Store: `qa/store/cong-viec` · CAPTURE.md
- Runner: `/agent-qa-mobile` only · `yarn e2e-qa-mobile`
- reviewUrl: prototype ios/android `#GV-W`

---

## Handoff next

1. `/agent-dev-ios` → T-CV-IOS-01..04 · `implement/ios.md`
2. `/agent-dev-android` → T-CV-AND-01..04 · `implement/android.md`
3. `/agent-qa-mobile` → T-CV-QA-01 (e2eQa ON)
4. `/agent-review-mobile` sau QA
5. **GAP-PKT-ROLE-01** — stop sau role này · compact `handoff/team_lead-compact.md`

---

## Full paths

- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/STATUS.md`
- route_confirm: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/task/route_confirm.md`
- solution: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/be/solution-discovery.md`
- design: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/ui/design.md`
- compact prior sa: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cong-viec/handoff/sa-compact.md`
- CTX: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cong-viec.md`
