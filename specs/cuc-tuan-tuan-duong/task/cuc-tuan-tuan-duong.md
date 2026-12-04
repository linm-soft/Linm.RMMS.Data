# TL — Tasks — cuc-tuan-tuan-duong (Cục tuần · Tuần đường · list RO)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong` |
| title | [Mobile] [Cục tuần] -> Tuần đường (list) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`list` · RO search + pager |
| packKind | **`list`** (PO + Design + SA confirm · twin + detail closed) |
| stack | `native_dual` |
| thisAction | **1** — owner list `#sc-cuc-tuan-tuan-duong` · DES-MOB-CTTD · PH-01..05 only · **cấm** gộp twin/detail/CRUD |
| route_confirm | **route_a** (autoApprove=ON) · entry cuc-tuan tile → push list · back hub · row → sibling `cuc-tuan-tuan-duong-detail` nav-only · **không** URL HTTP / `mfeStdUrl` mới |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** · **không** scaffold |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · **giữ** `patrol/sessions` · **cấm** invent `api/v1/cuc-tuan-tuan-duong` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Patrol · **cấm ERP.*** · Step 4b **N/A** |
| twin | `hoat-dong-tuan-tuan-duong` = **shared_action reuse** · **cấm** fork / re-enqueue twin |
| detail | row tap nav-only → `cuc-tuan-tuan-duong-detail` · **không** embed / start sibling trong pack list |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_0b0ff9a4` · solution_confirm=approve |
| prior · design | **confirmed** · `ui/design.md` · dual proto · `handoff/design-compact.md` · `task_e5d7a856` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_8c7ea0ef` · AC-01..10 |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-duong-*.md` · `handoff/data_analy-compact.md` · `task_dd1d8417` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` / `mfeStdUrl` / yarn build ở role TL |
| taskId | `task_567921af` |
| updatedAt | `2026-11-19T06:45:00.000Z` |

**Cấm:** invent API path · ERP.* · mfeStdUrl · embed detail · typed CRUD / export / FAB · mock rows (GAP-MOB-REAL-02) · fork twin · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native ở role TL · LinErpListFilterBar.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — native push từ cuc-tuan tile → `#sc-cuc-tuan-tuan-duong` · back hub · row → detail sibling · **không** URL HTTP mới · tabs: none |
| `kit_skip` | **yes** — BackButton / NavTitle / SearchField / TextButton / List / Chip / EmptyState / SecondaryButton / IconButton / Text **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GET `patrol/sessions` live · Step 4b **N/A** · **cấm** TL chạy |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all proxy đủ |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-19T06:45:00.000Z`.

---

## Tasks (1 action = 1 feature · pack list)

| id | platform | deps | skills / `devSlash` | summary |
|----|----------|------|---------------------|---------|
| `T-IOS-CTTD` | iOS | SA `task_0b0ff9a4` · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` | List RO PH-01..05 · GET sessions · twin reuse · empty/error+retry · pager 20 · nav detail sibling |
| `T-AND-CTTD` | Android | SA · Design · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` | parity dual list · same API · same zones |
| `T-BE-*` / `T-BFF-*` / `T-KIT-*` | — | — | — | **N/A** · Step 4b **N/A** |
| `T-QA-CTTD` | QA | T-IOS · T-AND PASS | `/agent-qa-mobile` | AC-01..10 · Maestro slug · dual · **chỉ** `/agent-qa*` · **cấm** e2e ở TL |
| `T-QA-TAB-01` | QA cite | — | `/agent-qa-mobile` | tabs: none · shell giữ · **cấm** invent tab |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CTTD`) → `/agent-dev-android` (`T-AND-CTTD`) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

---

## route_confirm

**route_a** — native push, không deep link / URL HTTP mới.

| From | To | How |
|------|----|-----|
| cuc-tuan hub tile **Tuần đường** | `#sc-cuc-tuan-tuan-duong` | iOS/Android navigation push list owner |
| Back | cuc-tuan hub | BackButton / onBack |
| row tap | `cuc-tuan-tuan-duong-detail` + session id | nav-only · **cấm** embed · **cấm** implement detail trong pack |
| twin `hoat-dong-tuan-tuan-duong` | same list surface | **shared_action reuse** · **cấm** fork |

**Cấm** `mfeStdUrl` · **cấm** invent web route owner trên native.

---

## Zones / kit (cite Design · html-to-native-map)

| Zone | controlHint | notes |
|------|-------------|-------|
| PH-01 navBack/title | BackButton / NavTitle | hub / **Tuần đường** |
| PH-02 searchInput/Btn | SearchField / TextButton | submit → page=1 |
| PH-03 listHost + rows | List / Text / Chip | code · route · status · date · user · km · §B |
| PH-04 empty/error/retry | EmptyState / SecondaryButton | fail→retry · **cấm** mock |
| PH-05 pager* | IconButton / Text | Trang {page}/{total} · pageSize **20** |

Screen id: `DES-MOB-CTTD` · `data-testid=cuc-tuan-tuan-duong` · `#sc-cuc-tuan-tuan-duong`.

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong`  
States: `?empty=1` · `?fail=1` · `?loading=1` · peerStdUrl=—

---

## API contract (SA · cite only · unchanged)

| Action | App path | Notes |
|--------|----------|-------|
| List | `GET patrol/sessions?patrolType=Tuần đường&search=&page=&pageSize=20` | BFF `mobile-bff/api/v1` proxy · RO |
| Refresh | same GET | §E · no write queue |
| OUT | POST/PUT/DELETE · invent feature path · export · GET `{id}` embed | **cấm** |

**Cấm** invent `api/v1/cuc-tuan-tuan-duong` · **cấm** ERP.*.

---

## Source map

### T-IOS-CTTD

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Screen | new list feature under Presentation (owner slug) · View + ViewModel |
| Nav | wire cuc-tuan tile → list · back · row → detail sibling (nav stub OK nếu detail chưa ship) |
| Twin | reuse same list action/surface với `hoat-dong-tuan-tuan-duong` · **cấm** duplicate fork |
| API | GET `patrol/sessions` + `patrolType=Tuần đường` · search · page · pageSize 20 |
| States | loading · empty · error+retry · **cấm** mock rows |
| ssot.zones | DES-MOB-CTTD · PH-01..05 · `#sc-cuc-tuan-tuan-duong` |
| Build (Dev) | `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · **cấm** TL chạy |

### T-AND-CTTD

| Area | Path / note |
|------|-------------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Screen | Compose list + ViewModel · parity copy VN + fields |
| Nav / twin / API / states | same as iOS |
| ssot.zones | same DES dual |
| Build (Dev) | `./gradlew :app:assembleDebug` · **cấm** TL chạy |

---

## DoD per task

### T-IOS-CTTD / T-AND-CTTD

1. PH-01..05 ship dual · kit map cite · token (cấm hard-code ngoài token).
2. Live GET `patrol/sessions?patrolType=Tuần đường` · search reset page=1 · pager size 20.
3. Empty / error + retry · **cấm** mock / fake 200.
4. Twin shared_action reuse · row nav detail sibling only (không embed).
5. Dual parity zones + copy (**GAP-MOB-ALIGN-01**).
6. Ghi `implement/ios.md` / `implement/android.md` · build PASS trước Dev done.
7. **Cấm** invent API · ERP · mfeStdUrl · CRUD/export · Step 4b · e2e ở Dev ngoài gate Dev.

### Shared AC (cite PO AC-01..10)

- AC list live + search + pager · dual chrome · twin same surface · fail→retry no mock · detail nav-only.

### Build gate (Dev — HARD · **cấm** TL chạy)

| Platform | Command |
|----------|---------|
| iOS | `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` |
| Android | `./gradlew :app:assembleDebug` |
| BFF / BE | **n/a** |

**Cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa-mobile` / `yarn build` ở TL.

---

## Out of pack (cấm giao Dev trên slug này)

| Item | Owner |
|------|-------|
| `cuc-tuan-tuan-duong-detail` implement | sibling slug · ngoài pack list |
| twin fork / re-enqueue `hoat-dong-tuan-tuan-duong` | **cấm** |
| export / CRUD / invent BFF path | **cấm** P1 |
| Step 4b / migration / new endpoint | **N/A** |

---

## Handoff → Dev

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| task | `T-IOS-CTTD` |
| artifact | `specs/cuc-tuan-tuan-duong/implement/ios.md` |
| then | `/agent-dev-android` · `T-AND-CTTD` · `implement/android.md` |
| e2eQa | queued → `/agent-qa-mobile` · **cấm** e2e ở TL |
| compact | `handoff/team_lead-compact.md` |

## Version meta

| skillId | skillVersion | rulesVersion | schemaVersion |
|---------|--------------|--------------|---------------|
| agent-tl-mobile | 2026.11.18.1 | 2026.11.15.2 | 1 |
