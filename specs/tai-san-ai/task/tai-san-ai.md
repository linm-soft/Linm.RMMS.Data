# TL — Tasks — tai-san-ai (Camera AI · Tài sản)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai` |
| title | [Mobile] [Tài sản] → Camera AI |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design + SA confirm · Pattern B · **cấm** bottom-sheet) |
| stack | `native_dual` |
| thisAction | **Camera AI** `#sc-tai-san-ai` `DES-MOB-TAI-SAN-AI` only · AA-01..AA-09 · entry hub `#sc-tai-san` tile `#tile-ai` → **push** · GPS Acc≤30/deny **on submit** · PhotoRow · uploads→ImageUrl · SearchInput route · POST detect-assets · toast Code · push sibling `tai-san-ai-hitl` · **SCORE % ẩn** detect · **cấm** Confirm/Dismiss / Excel / invent path / overwrite `asset-ai` / `AssetHub` |
| route_confirm | **route_a** (autoApprove=ON) · hub `#sc-tai-san` `#tile-ai` → **push** `#sc-tai-san-ai` · back «Tài sản» → pop hub · pack `tabs: none` · shell Tab 5 **giữ** · tab **`home`** active · deep link **n/a** P1 |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy · **cấm** invent `TaiSanAiController` / `api/v1/tai-san-ai` / `asset-ai` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP AiVision (+ Integration / optional Patrol) · **cấm ERP.*** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `task_16afc400` · solution_confirm=approve · contentHash `sha256:tsai-sa-20261120a` · compact `handoff/sa-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `task_cadff34c` · compact `handoff/design-compact.md` · design_confirm=approve · real_view_parity=v1 |
| prior · po | **confirmed** · `po/requirement.md` · `task_0e74d298` · compact `handoff/po-compact.md` · CTX `docs/context/features/tai-san-ai.md` |
| prior · data_analy | **confirmed** · `_data-analy/tai-san-ai-control-hint.md` · `tai-san-ai-bff-endpoints.md` · `tai-san-ai-action-tree.md` · `tai-san-ai-real-data.md` · contentHashPrior `sha256:tai-san-ai-control-hint-20261120` · compact `handoff/data_analy-compact.md` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| taskId | `task_e4355393` |
| updatedAt | `2026-11-20T05:40:00.000Z` |

**Cấm:** gộp sibling `tai-san-ai-hitl` · invent AiVision/Excel/ERP.* · Confirm/Dismiss trên slug · fake lat/lng · gõ tay GPS · `mock://` · fake HTTP 200 / invent Code · Score% chrome detect (`GAP-MOB-TSAI-SCORE-01` **closed** · ẩn · bind HITL) · overwrite peer `AssetAi` / `AssetHub` · system alert · watermark Gói · `mfeStdUrl` · gộp iOS+Android 1 task id · Step 4b / migration / e2e / implement native @ TL.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse |
| `route_confirm` | **route_a** — sheet owner `tai-san-ai` · entry reuse hub `tai-san` `#tile-ai` toast→**push** · không tab mới · không deep link P1 |
| `kit_skip` / PhotoRow | TopBar / SearchInput / Primary / Secondary / Banner / Toast / GPS / Empty / LeaveConfirm **đã map** · PhotoRow + Camera = **compose** (`kit_missing_confirm` **approve** · Design/SA) · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — detect-assets + uploads **LIVE** · **không** pack `T-BE-*` / migration · **cấm** TL Step 4b |
| `T-BFF-*` | **n/a** — Mobile.Bff catch-all đủ `ai-vision/*` · `integration/*` · `patrol/*` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Tab 5 · tab **`home`** → `#sc-tai-san` · tap `#tile-ai` (Camera AI) → **push** `#sc-tai-san-ai` `DES-MOB-TAI-SAN-AI` (thay toast stub `taiSan.toast.ai`). Back «Tài sản» (iOS text + chevron · Android icon-only OK) → pop hub. Camera / GPS / upload / route search / detect / cancel = **cùng slug**. Pack `tabs: none` · shell Tab 5 **giữ**. Sibling collect / adjust / list / ket-cau / Confirm HITL = **OUT** · sau detect ok chỉ toast Code + navigate enqueue `tai-san-ai-hitl`. |
| route_b / route_c | — không dùng |

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-20T05:40:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-tai-san-ai` | **MISSING** — không `Presentation/Features/TaiSanAi/*` | **T-IOS-TAI-SAN-AI** |
| Android `#sc-tai-san-ai` | **MISSING** — không `presentation/feature/taisanai/*` | **T-AND-TAI-SAN-AI** |
| Hub tile Camera AI | **DELTA** — iOS `TaiSanViewModel` `.tileAi` → toast `taiSan.toast.ai` · Android `taisan` cùng toast stub · **chưa** push | **wire trong T-IOS + T-AND** (thay toast → navigate TaiSanAi) · **cấm** reimplement hub · **cấm** overwrite AssetHub |
| Peer `AssetAi` + AiVision client | **LIVE** dual · uploads + detect use cases | **REUSE** domain/repo · **cấm** invent path · **cấm** overwrite peer UI |
| `POST/PUT ai-vision/uploads/*` | BE + BFF live · peer client live | **DELTA** wire trên sheet mới · ImageUrl trước detect · **cấm** `mock://` |
| `POST ai-vision/detect-assets` | BE live · peer client live | **DELTA** `DetectAssetsRequest` · toast Code · **Score ẩn** · push HITL |
| `GET integration/road-routes/search` | live · hub/TaiSan đã dùng search | **SearchInput AA-05** · no seed · require RouteId on submit |
| optional `GET patrol/sessions` / nearby | live | **optional** AA-06 / AA-07 soft · không block P1 nếu empty |
| GPS / deny | `GetCurrentLocationUseCase` · GpsDeny live | **reuse** · Pattern B: Acc≤30 + deny **on submit** · **cấm** fake / gõ tay |
| Camera / PhotoRow | peer AssetAi / VisCapture / AssetCollect | **reuse compose** · rồi uploads (MEDIA-01) |
| Kit TopBar/Search/Primary/Secondary/Banner/Toast | dual map | **reuse** · **cấm** `T-KIT-*` |
| New BE / invent path | detect + uploads **LIVE** | **T-BE-*** = **n/a** P1 |
| Confirm/Dismiss / HITL UI | sibling `tai-san-ai-hitl` | **cấm** ship Confirm UI · chỉ enqueue + navigate |

---

## Tasks (1 action = 1 feature)

| id | platform | deps | skills | summary |
|----|----------|------|--------|---------|
| `T-IOS-TAI-SAN-AI` | iOS | SA confirmed · kit_skip · Design dual · route_a | `/agent-dev-ios` · `/dev-ios-swiftui` · `/ios-new-screen` | Ship `DES-MOB-TAI-SAN-AI` AA-01..09 · wire hub `#tile-ai` → push · GPS · camera · uploads → ImageUrl · SearchInput route · POST detect · Score **ẩn** · toast Code · push `tai-san-ai-hitl` · Pattern B |
| `T-AND-TAI-SAN-AI` | Android | SA confirmed · kit_skip · serial after iOS preferred | `/agent-dev-android` · `/dev-android-compose` · `/android-new-screen` · `/android-new-api-call` | Compose parity dual · CameraX still · same BFF/GPS/offline · Score ẩn · dual chrome |
| `T-BE-*` | BE | — | — | **N/A** · detect + uploads LIVE · **cấm** invent / migration |
| `T-BFF-*` | — | — | — | **N/A** · proxy catch-all |
| `T-KIT-*` | — | — | — | **N/A** · kit reuse + PhotoRow compose |
| `T-QA-TAB-01` | QA cite | Dev dual PASS | `/agent-qa-mobile` | Shell Tab 5 **giữ** · pack `tabs: none` · tab **home** · **cấm** invent (`GAP-TAB-01`) |
| `T-QA-TAI-SAN-AI` | QA | T-IOS · T-AND | `/agent-qa-mobile` | Maestro slug `tai-san-ai` · `yarn e2e-qa-mobile` · GPS Acc/deny on submit · offline toast · Score ẩn · HITL enqueue · store PNG `qa/store/tai-san-ai` · **chỉ** `/agent-qa*` |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-TAI-SAN-AI`) → `/agent-dev-android` (`T-AND-TAI-SAN-AI`) · **cấm** 1 file task gộp hai nền · **cấm** enqueue sibling HITL UI · **cấm** Step 4b ở Dev P1.

---

## Source map (cite live paths)

### T-IOS-TAI-SAN-AI

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/TaiSanAi/*` — sheet AA-01..09 + PhotoRow + SearchInput + GPS + Banner · **cấm** WebView HTML |
| Entry wire | `Presentation/Features/TaiSan/TaiSanViewModel.swift` — `.tileAi` **thay toast** → open AI · `App/AppRouter.swift` — `navigationDestination` push dưới TaiSan (pattern collect/adjust) · **cấm** reimplement hub · **cấm** overwrite AssetHub/AssetAi |
| Router | `App/AppRouter.swift` · home tab · stack dưới TaiSan · `showTaiSanAi` |
| Use cases | **REUSE** `Domain/UseCases/AssetAiUseCases.swift` + `AiVisionRepository` upload init+object + detect · `GetCurrentLocationUseCase` · `SearchRoadRoutesUseCase` · optional sessions/nearby · still camera · **cấm** invent path |
| Location | `CoreLocationReader` · Acc≤30 + deny on submit · GpsDenyModal · **cấm** fake / gõ tay |
| Camera | AVFoundation **still** · PhotoRow · upload → ImageUrl · **cấm** `mock://` |
| Repo | AiVision client — `POST ai-vision/uploads/init` · `PUT …/uploads/{id}/object` · `POST ai-vision/detect-assets` · Integration road-routes/search · optional nearby · **cấm** invent `tai-san-ai` / `asset-ai` path |
| Deny / leave | reuse GpsDenyModal · LeaveConfirm dirty · **cấm** `UIAlertController` |
| Nav HITL | sau detect ok · toast Code · navigate `tai-san-ai-hitl` · **cấm** Confirm/Dismiss UI · **cấm** Score% chrome |
| Copy | VN SSOT Design · toast «Đã gửi · {Code}» · err toast Pattern B |
| Store privacy | Info.plist camera + location · verify PrivacyInfo (`GAP-SA-STORE-01`) |
| DI | `App/AppContainer.swift` |
| ssot.zones | `DES-MOB-TAI-SAN-AI` · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal |
| kit | `LinmTopBar` · PhotoRow+Camera **compose** · SearchInput · GPS Text RO · Banner · Primary/Secondary · Toast · Empty · LeaveConfirm · typography `LinmTokens` · cite `ui/html-to-native-map.md` |
| BFF | uploads + detect + road-routes + optional sessions/nearby · base `{BffBase}/mobile-bff/api/v1` · **cấm** invent · **cấm** fake 200/Code |

### T-AND-TAI-SAN-AI

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `presentation/feature/taisanai/*` — sheet parity AA-01..09 |
| Entry wire | `presentation/feature/taisan/TaiSanViewModel.kt` · `#tile-ai` thay toast · `AppNavHost` / MainTab — `navigate("tai-san-ai")` từ hub (pattern collect) · **cấm** reimplement hub · **cấm** overwrite assetai/assethub |
| Use cases | **REUSE** `domain/usecase/AssetAiUseCases.kt` + AiVision repo · location · SearchRoadRoutes · still camera |
| Location | `AndroidLocationReader` / `GetCurrentLocationUseCase` · Acc≤30 + deny on submit |
| Camera | CameraX `ImageCapture` · permission `CAMERA` + Play Data safety |
| DI / nav | Hilt + AppNavHost · push HITL slug sibling |
| kit / ssot | same dual map · Score **ẩn** · Pattern B CTA |

### T-BE-* / T-BFF-*

| | |
|--|--|
| Status | **N/A** — `POST api/v1/ai-vision/detect-assets` + `POST/PUT api/v1/ai-vision/uploads/*` LIVE · Mobile.Bff catch-all đủ · **không** pack `T-BE-*` / migration P1 |
| TL turn | **pack only** · **cấm** Step 4b / implement / migration |
| App P1 | uploads **required** trước detect · Pattern B: CTA **luôn bật** trừ detecting · validate ImageUrl / GPS Acc≤30 / RouteId **on submit** (toast + Banner · **cấm** fake 200) |

---

## DoD per task

### Shared AC (both native · cite PO + SA + Design)

1. Sheet **Camera AI** full (`DES-MOB-TAI-SAN-AI`): AA-01..AA-09 · guestGate · errBanner · leave · **cấm** bottom-sheet · **cấm** Score% chrome.
2. Entry: hub `#sc-tai-san` `#tile-ai` → push owner · **cấm** toast-only sau ship · **cấm** reimplement hub · **cấm** overwrite AssetHub/AssetAi.
3. Appear: start GPS · PhotoRow empty · route SearchInput empty (no seed) · optional patrol/nearby.
4. GPS pin * · Lat/Lng RO · Acc≤30 + deny **on submit** · GpsDeny · **cấm** fake / gõ tay · BE reject 0,0.
5. PhotoRow + camera · capture → **uploads init+object** → `ImageUrl` · fail → toast · block detect · **cấm** `mock://` (MEDIA-01).
6. AA-05 SearchInput → `GET integration/road-routes/search` · require `RouteId` (+ RouteLabel) on submit.
7. Primary **Gửi nhận diện** Pattern B: CTA on trừ detecting · POST `ai-vision/detect-assets` · busy · toast **Đã gửi · {Code}** · navigate `tai-san-ai-hitl` · 422/mạng → toast/Banner · giữ form · **cấm** invent Code · **cấm** fake 200.
8. Score % **ẩn** detect (`GAP-MOB-TSAI-SCORE-01` closed) · bind HITL · **cấm** hardcode demo %.
9. Confirm/Dismiss **không** trên slug · HITL owner `tai-san-ai-hitl` only.
10. Secondary **Hủy** / back → hub · leave dirty in-app · **cấm** system alert.
11. Kit reuse · PhotoRow compose · **cấm** watermark Gói / device label / «Có mạng».
12. Dual copy parity · Android back icon-only OK.
13. Tab 5 shell giữ · pack `tabs: none` · tab **home** (`T-QA-TAB-01`).
14. Store: camera + location privacy trước ship (`GAP-SA-STORE-01`).
15. Offline: màn mở · upload/detect fail → toast · **cấm** fake 200 / fake Code · **cấm** invent outbox P1.
16. **Cấm** ship sibling surfaces trên pack này (HITL Confirm · collect · adjust · list · ket-cau · Excel).

### Field / kit parity (cite `ui/html-to-native-map.md`)

| Field | Kit / surface | Notes |
|-------|---------------|-------|
| AA-01 navBack / title | `LinmTopBar` | iOS back **Tài sản** · Android icon-only |
| AA-02 section | SectionLabel 13 | Chụp TS / thiết bị mới |
| AA-03 photos | PhotoRow compose + camera | → uploads → ImageUrl |
| AA-04 gps | Text RO | Lat/Lng · Acc≤30 on submit |
| AA-05 route | SearchInput | road-routes/search · no seed |
| AA-06 patrolTrip | Text optional | sessions |
| AA-07 nearbyWarn | Banner soft | nearby opt |
| AA-08 btnSend | `LinmPrimaryButton` | only detecting disable |
| AA-09 btnCancel | `LinmSecondaryButton` | → hub |
| errBanner / toast / guest / leave | Banner/Toast/Empty/Modal | Pattern B |
| SCORE | — | **OUT** detect · HITL |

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
| Upload init | `POST ai-vision/uploads/init` | MEDIA-01 P1 |
| Upload object | `PUT ai-vision/uploads/{id}/object` | → ImageUrl |
| Detect | `POST ai-vision/detect-assets` | ImageUrl* Lat/Lng* RouteId* · RouteLabel · PatrolTripId · Engine · toast Code · Score ẩn |
| Route search | `GET integration/road-routes/search` | AA-05 |
| Prefill (opt) | `GET patrol/sessions` | AA-06 |
| Nearby (opt) | `GET ai-vision/asset-candidates/nearby` | AA-07 soft |
| GPS / camera / toast / nav HITL | — | device · enqueue `tai-san-ai-hitl` |

**Cấm** invent `api/v1/tai-san-ai` · Confirm/Dismiss paths trên slug này · ERP.*.

---

## Out of pack (cấm giao Dev trên slug này)

| Item | Owner |
|------|-------|
| Confirm / Dismiss UI | sibling `tai-san-ai-hitl` |
| Score % chrome | HITL · **cấm** detect |
| collect / adjust / list / ket-cau / AssetHub / AssetAi overwrite | sibling / peer · **cấm** gộp |
| Invent TaiSanAiController / Excel / ERP.* | **cấm** |
| New kit chrome package | **cấm** `T-KIT-*` |
| Step 4b / migration / e2e | **không** ở TL · QA khi tới lượt |
| Watermark Gói / device label / proto-click | **cấm** |

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| Next | `/agent-dev-ios` (`T-IOS-TAI-SAN-AI`) rồi `/agent-dev-android` (`T-AND-TAI-SAN-AI`) |
| Chain this turn | **không** (roleOnly=`team_lead` · GAP-PKT-ROLE-01) |
| implement stubs | Dev ghi `implement/ios.md` · `implement/android.md` khi tới lượt |
| reviewUrl | dual `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/{ios,android}/index.html#sc-tai-san-ai` |
| QA sau Dev | `yarn e2e-qa-mobile` · Maestro slug `tai-san-ai` · store PNG `qa/store/tai-san-ai` · **chỉ** `/agent-qa*` |
| Step 4b | **N/A** detect+uploads live · **cấm** TL chạy · **cấm** invent path |

---

## VERIFY GATE (roleOnly=`team_lead`)

| Check | Result |
|-------|--------|
| task/tai-san-ai.md | **PASS** · T-IOS-TAI-SAN-AI · T-AND-TAI-SAN-AI · T-BE **n/a** · T-BFF **n/a** · T-KIT **n/a** · route_a · source lock |
| Prior SA + Design + PO + data-analy | **PASS** · compact exists · hashes cite · **cấm** invent API / control |
| ios_repo + android_repo + route_confirm | **PASS** · repos có · autoApprove route_a |
| Kit | **PASS** · reuse map · PhotoRow compose · T-KIT **n/a** |
| Step 4b / migration / e2e | **SKIP** (cấm role TL) |
| yarn build / start:std / implement native Write | **SKIP** (cấm role TL) |
| Chain other role | **SKIP** · GAP-PKT-ROLE-01 |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T05:40:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:tsai-tl-task-20261120a |
| priorControlHintHash | sha256:tai-san-ai-control-hint-20261120 |
| priorSaHash | sha256:tsai-sa-20261120a |
| dorGate | PASS |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 dorGate=PASS -->
