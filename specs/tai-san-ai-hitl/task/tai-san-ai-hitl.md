# TL — Tasks — tai-san-ai-hitl (HITL · Tài sản AI)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| title | [Mobile] [Tài sản] → AI HITL sheet |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design + SA confirm · Pattern B · **cấm** bottom-sheet) |
| stack | `native_dual` |
| thisAction | **HITL** `#sc-tai-san-ai-hitl` `DES-MOB-TSAIH` only · AA-10…AA-14 · entry parent `tai-san-ai` after detect → **push** `/:id` · GET Draft · RO class/route/km · SCORE **SHOW** pill · MapKit/GMaps pin local · POST confirm\|dismiss · busy gate · leave dirty pin · toast → hub `tai-san` **replace** · **cấm** detect/upload/Excel / invent path / overwrite peer |
| route_confirm | **route_a** (autoApprove=ON) · parent `#sc-tai-san-ai` detect ok → **push** `#sc-tai-san-ai-hitl` + `:id` · back leave-guard → hub `tai-san` · success confirm/dismiss → hub **replace** · pack `tabs: none` · shell Tab 5 **giữ** · tab **`home`** · deep link **n/a** P1 |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy · **cấm** invent HITL controller |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP AiVision AssetCandidates · **cấm ERP.*** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_532ca7a1` · solution_confirm=approve · contentHash `sha256:tai-san-ai-hitl-control-hint-20261120` · compact `handoff/sa-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `task_51c9a476` · compact `handoff/design-compact.md` · design_confirm=approve · real_view_parity=v1 · SCORE SHOW · MAP-01 |
| prior · po | **confirmed** · `po/requirement.md` · `task_f10b90a6` · compact `handoff/po-compact.md` · CTX `docs/context/features/tai-san-ai-hitl.md` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-ai-hitl-control-hint.md` · `tai-san-ai-hitl-bff-endpoints.md` · `tai-san-ai-hitl-action-tree.md` · `tai-san-ai-hitl-real-data.md` · contentHashPrior `sha256:tai-san-ai-hitl-control-hint-20261120` · compact `handoff/data_analy-compact.md` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| taskId | `task_79faa766` |
| updatedAt | `2026-11-20T00:34:30.000Z` |
| skillVersion | `2026.11.18.1` |

**Cấm:** gộp parent `tai-san-ai` detect UI · invent AiVision/Excel/ERP.* · detect/upload on slug · fake 200 · invent map API · `mock://` · system alert · watermark Gói · `mfeStdUrl` · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native @ TL · SCORE gate CTA · overwrite peer AssetAi/AssetHub/TaiSanAi.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — sheet owner `tai-san-ai-hitl` · entry parent detect → push `:id` · success → hub `tai-san` replace · không tab mới · không deep link P1 |
| `kit_skip` | TopBar / ListRow / Primary / Danger / Toast / Empty / LeaveModal / MapKit·GMaps **đã map** (`kit_missing_confirm` **approve** · Design) · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GetById/confirm/dismiss **LIVE** · **không** pack `T-BE-*` / migration · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all đủ `ai-vision/asset-candidates/*` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Tab 5 · tab **`home`** · parent `#sc-tai-san-ai` sau detect ok → **push** `#sc-tai-san-ai-hitl` `DES-MOB-TSAIH` + route param `:id` (candidate id). Back AA-10 leave-guard dirty pin → hub `#sc-tai-san`. Confirm/Dismiss ok → toast → hub **replace** (không stack HITL). Pack `tabs: none` · shell Tab 5 **giữ**. Detect/upload/Excel/list/collect = **OUT**. |
| route_b / route_c | — không dùng |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-20T00:34:30.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-tai-san-ai-hitl` | **MISSING** — không `Presentation/Features/TaiSanAiHitl/*` | **T-IOS-TAI-SAN-AI-HITL** |
| Android `#sc-tai-san-ai-hitl` | **MISSING** — không `presentation/feature/taisanaihitl/*` | **T-AND-TAI-SAN-AI-HITL** |
| Parent navigate after detect | **DELTA** — parent `TaiSanAi` exists dual · enqueue HITL push `:id` | **wire trong T-IOS + T-AND** (nav từ parent) · **cấm** reimplement detect |
| `GET ai-vision/asset-candidates/{id}` | BE + BFF **LIVE** · native client **MISSING** | **DELTA** extend `AiVisionRepository` getById · **cấm** invent controller |
| `POST …/{id}/confirm` · `POST …/{id}/dismiss` | BE + BFF **LIVE** · native client **MISSING** | **DELTA** confirm/dismiss + Note pinLocal · **cấm** invent path |
| SCORE pill SHOW | Design closed SCORE-01 | bind `{Score}%` RO · **không** gate CTA |
| Map pin local | Design closed MAP-01 | iOS MapKit · Android GMaps · drag local · Note pinLocal · **cấm** invent map API |
| Kit TopBar/ListRow/Primary/Danger/Toast/Empty/Leave | dual map | **reuse** · **cấm** `T-KIT-*` |
| New BE / Step 4b | GetById/confirm/dismiss **LIVE** | **T-BE-*** = **n/a** P1 |
| Peer AssetAi / AssetHub | LIVE | **cấm** overwrite |

---

## Tasks (1 action = 1 feature)

| id | platform | deps | skills | summary |
|----|----------|------|--------|---------|
| `T-IOS-TAI-SAN-AI-HITL` | iOS | SA confirmed · kit_skip · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` · `/ios-new-screen` | Ship `DES-MOB-TSAIH` AA-10…14 · GET Draft · SCORE SHOW · MapKit pin · POST confirm\|dismiss · leave dirty · wire parent push `:id` · hub replace |
| `T-AND-TAI-SAN-AI-HITL` | Android | SA confirmed · kit_skip · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` · `/android-new-screen` · `/android-new-api-call` | Compose parity dual · GMaps pin · same BFF/offline · SCORE SHOW · dual chrome |
| `T-BE-*` | BE | — | — | **N/A** · GetById/confirm/dismiss LIVE · **cấm** invent / migration |
| `T-BFF-*` | — | — | — | **N/A** · proxy catch-all |
| `T-KIT-*` | — | — | — | **N/A** · kit reuse + MapKit/GMaps |
| `T-QA-TAB-01` | QA cite | Dev dual PASS | `/agent-qa-mobile` | Shell Tab 5 **giữ** · pack `tabs: none` · tab **home** · **cấm** invent (`GAP-TAB-01`) |
| `T-QA-TAI-SAN-AI-HITL` | QA | T-IOS · T-AND | `/agent-qa-mobile` | Maestro slug `tai-san-ai-hitl` · `yarn e2e-qa-mobile` · load Draft · SCORE · pin · confirm/dismiss · leave · offline toast · store PNG `qa/store/tai-san-ai-hitl` · **chỉ** `/agent-qa*` |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-TAI-SAN-AI-HITL`) → `/agent-dev-android` (`T-AND-TAI-SAN-AI-HITL`) · **cấm** 1 file task gộp hai nền · **cấm** Step 4b ở Dev P1.

### Subtasks (cite SA T-*)

| id | covers | notes |
|----|--------|-------|
| NAV | AA-10 back · leave-guard · hub replace | parent push `:id` |
| SCR | `#sc-tai-san-ai-hitl` guest/empty/loading | Pattern B sheet |
| LOAD | GET `{id}` Draft | emptyDraft · toast fail · **cấm** fake 200 |
| FLD | AA-11 class/route/km RO | ListRow |
| SCORE | AA-11 score pill SHOW | `{Score}%` · **không** gate CTA |
| PIN | AA-12 MapKit/GMaps | drag local · Note pinLocal · **cấm** invent map API |
| CFM | AA-13 Primary confirm | busy only · AssetTypeCode=AssetClass · Note pinLocal? |
| DIS | AA-14 Danger dismiss | busy only · Note optional |

---

## Source map (cite live paths)

### T-IOS-TAI-SAN-AI-HITL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/TaiSanAiHitl/*` — sheet AA-10…14 + MapKit pin + SCORE pill · **cấm** WebView HTML |
| Entry wire | Parent `Presentation/Features/TaiSanAi/*` after detect ok → navigate HITL `:id` · `App/AppRouter.swift` `navigationDestination` · **cấm** reimplement detect · **cấm** overwrite AssetHub/AssetAi |
| Router | `App/AppRouter.swift` · home tab · push dưới TaiSan/TaiSanAi · success **replace** hub `tai-san` |
| Use cases | **EXTEND** `AiVisionRepository` + use cases: getById / confirm / dismiss · **cấm** invent path / controller |
| Map | MapKit Annotation draggable · pinLocal lat/lng in Note · **cấm** invent map REST |
| Repo | `GET ai-vision/asset-candidates/{id}` · `POST …/confirm` · `POST …/dismiss` · base `{BffBase}/mobile-bff/api/v1` · **cấm** fake 200 |
| Deny / leave | LeaveConfirm dirty pin · **cấm** `UIAlertController` |
| Copy | VN SSOT Design · toast confirm/dismiss · err toast Pattern B |
| DI | `App/AppContainer.swift` |
| ssot.zones | `DES-MOB-TSAIH` · `#sc-tai-san-ai-hitl` · AA-10…AA-14 · guestGate · emptyDraft · loading · leave-modal |
| kit | `LinmTopBar` · `LinmListRow` · MapKit · Primary/Danger · Toast · Empty · LeaveModal · typography `LinmTokens` · cite `ui/html-to-native-map.md` |

### T-AND-TAI-SAN-AI-HITL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `presentation/feature/taisanaihitl/*` — sheet parity AA-10…14 |
| Entry wire | Parent `presentation/feature/taisanai/*` · `AppNavHost` navigate(`tai-san-ai-hitl/{id}`) · success pop/replace hub · **cấm** overwrite assetai/assethub |
| Use cases | **EXTEND** `AiVisionRepository` getById/confirm/dismiss |
| Map | Google Maps Compose marker drag · pinLocal Note |
| DI / nav | Hilt + AppNavHost |
| kit / ssot | same dual map · SCORE **SHOW** · Pattern B CTA |

### T-BE-* / T-BFF-*

| | |
|--|--|
| Status | **N/A** — `GET/POST api/v1/ai-vision/asset-candidates/{id}` (+ confirm/dismiss) LIVE · Mobile.Bff catch-all đủ · **không** pack `T-BE-*` / migration P1 |
| TL turn | **pack only** · **cấm** Step 4b / implement / migration |
| App P1 | CTA **luôn bật** trừ busy · validate Draft loaded · toast fail · **cấm** fake 200 · **cấm** invent outbox |

---

## DoD per task

### Shared AC (both native · cite PO + SA + Design)

1. Sheet **HITL** full (`DES-MOB-TSAIH`): AA-10…AA-14 · guestGate · emptyDraft · loading · leave · **cấm** bottom-sheet.
2. Entry: parent `#sc-tai-san-ai` detect ok → push + `:id` · **cấm** deep-link invent P1 · **cấm** overwrite peers.
3. Appear: GET Draft by `:id` · RO class/route/km · SCORE pill SHOW `{Score}%` · **không** gate CTA (SCORE-01).
4. Map AA-12: iOS MapKit · Android GMaps · draggable pin local · Note pinLocal · **cấm** invent map API (MAP-01).
5. Primary **Xác nhận vào sổ** Pattern B: CTA on trừ busy · POST confirm · AssetTypeCode=AssetClass · Note pinLocal? · toast → hub **replace**.
6. Danger **Bỏ qua nhận diện sai**: POST dismiss · busy only · toast → hub replace.
7. Back AA-10: leave-guard nếu dirty pin · → hub `tai-san` · **cấm** system alert.
8. Guest → login Empty · missing Draft → emptyDraft · offline/fail → toast · **cấm** fake 200 / invent outbox P1.
9. Kit reuse · **cấm** watermark Gói / device label / «Có mạng».
10. Dual copy parity · Android back icon-only OK.
11. Tab 5 shell giữ · pack `tabs: none` · tab **home** (`T-QA-TAB-01`).
12. **Cấm** ship detect/upload/Excel/list/collect/adjust trên pack này.

### Field / kit parity (cite `ui/html-to-native-map.md`)

| Field | Kit / surface | Notes |
|-------|---------------|-------|
| AA-10 navBack / title | `LinmTopBar` | leave-guard · iOS back text · Android icon-only |
| AA-11 fields | `LinmListRow` RO | class/route/km |
| AA-11 score | Score pill SHOW | `{Score}%` · no CTA gate |
| AA-12 pin | MapKit / GMaps | local drag · Note pinLocal |
| AA-13 btnConfirm | `LinmPrimaryButton` | only busy disable |
| AA-14 btnDismiss | DangerButton | only busy disable |
| toast / guest / empty / leave | Toast/Empty/Modal | Pattern B |

### Build gate (Dev — HARD trước Dev done · **cấm** TL chạy)

| Platform | Command | Dest |
|----------|---------|------|
| iOS | `xcodegen generate` + `xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build` | **iPhone 17 Pro** |
| Android | `./gradlew :app:assembleDebug` | debug APK |
| BFF | `dotnet build` chỉ nếu đổi proxy contract — thường **không** | PASS nếu đổi |
| BE | — | **N/A** P1 · **cấm** TL `dotnet build` / migration |

**Cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa-mobile` / `yarn build` ở TL.

### API contract (from SA — cite only)

| Action | App path | Notes |
|--------|----------|-------|
| Get Draft | `GET ai-vision/asset-candidates/{id}` | LOAD · empty/fail toast |
| Confirm | `POST ai-vision/asset-candidates/{id}/confirm` | AssetTypeCode=AssetClass · Note pinLocal? |
| Dismiss | `POST ai-vision/asset-candidates/{id}/dismiss` | Note optional |
| Init-data (opt) | `GET ai-vision/asset-candidates/init-data` | optional |
| Pin / toast / nav hub | — | local · replace hub |

**Cấm** invent `api/v1/tai-san-ai-hitl` · detect/upload on slug · ERP.*.

---

## Out of pack (cấm giao Dev trên slug này)

- detect-assets · uploads · Excel · road-assets · invent HITL controller · ERP.* · mfeStdUrl · Step 4b / migration · peer AssetAi/AssetHub overwrite · invent outbox · SCORE gate CTA · invent map API

---

## Handoff next

| Next | Slash | Notes |
|------|-------|-------|
| Dev iOS | `/agent-dev-ios` | `T-IOS-TAI-SAN-AI-HITL` first |
| Dev Android | `/agent-dev-android` | `T-AND-TAI-SAN-AI-HITL` after iOS preferred |
| QA | `/agent-qa-mobile` | queued e2eQa · **chỉ** QA chạy `yarn e2e-qa-mobile` |

compact: `handoff/team_lead-compact.md`  
STATUS: phase → `dev` · team_lead **confirmed**
