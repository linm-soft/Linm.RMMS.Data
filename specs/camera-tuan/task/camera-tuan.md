# Team lead — Task — camera-tuan (mobile sheet · Camera tuần đường)

| Field | Value |
|-------|-------|
| feature | `camera-tuan` |
| title | [Mobile] Camera tuần đường — CamPatrolPage SSOT |
| this role | `team_lead` · `/agent-tl-mobile` |
| requestSource | run packet `task_35c565c8` · `/agent-qldb-workflow-mobile` · roleOnly=`team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** |
| stack | `native_dual` |
| Feature Kind | **sheet** `#sc-cam-patrol` / DES-MOB-CT-PATROL · finder+file · model Sự cố/Biển báo · Pattern B · **cấm** typed CRUD / FilterBar/export |
| route_confirm | **route_a** — BY-URL `/camera-tuan` → `#sc-cam-patrol` · entry tuan-duong / Field hub · guest→login · emptyNoSession→mở ca · **cấm** `mfeStdUrl` · **cấm** invent tab |
| autoApprove | **ON** · `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-20T01:33:00.000Z` |
| e2eQa | ON · queued `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** `mfeStdUrl` · **cấm** TL e2e / `yarn start:std` / yarn build |
| prior · data_analy | **confirmed** · `handoff/data_analy-compact.md` · `task_e84b2caf` · bffHash `sha256:camera-tuan-bff-20261120` |
| prior · po | **confirmed** · `handoff/po-compact.md` · `task_a7e8bdbb` |
| prior · design | **confirmed** · `handoff/design-compact.md` · `task_97fd34cb` · design_confirm=approve · kit_missing_confirm=approve |
| prior · sa | **confirmed** · `handoff/sa-compact.md` · `task_d7773d74` · solution_confirm=approve · Step 4b **SKIP** · contentHash `sha256:camera-tuan-sa-20261120` |
| taskId | `task_35c565c8` |
| updatedAt | `2026-11-20T01:33:00.000Z` |
| thisAction | Camera tuần (finder+file · detect/edge · capture · confirm/skip) · peer `cam-patrol` **keep** · share API only · **cấm** overwrite peer |

**Cấm:** gộp sibling · invent `api/v1/camera-tuan` / `CameraTuanController` / `cameras*` · ERP.* · `mfeStdUrl` · fake GPS/class · empty `ImageBase64` khi server detect · overwrite `cam-patrol` · Step 4b / migration / e2e / implement native ở role TL · gộp iOS+Android 1 task id.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` · reuse |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` · reuse |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all · **cấm** `CameraTuanController` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Patrol + AiVision + Incident + Files · **cấm ERP.*** · DTO live |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix · App→Bff only |
| kit | reuse TopBar / Segmented / Primary / Secondary / Banner / Toast / Sheet / Empty+CTA · CameraFinder AVCapture/CameraX (kit_missing approved · no new package) · **không** `T-KIT-*` |
| scaffold | repos **đã có** — **không** `scaffold_new` |
| Step 4b | **SKIP** — DTO Detect/Edge/CreateIncident live · T-BE **n/a** |
| peer | `cam-patrol` keep · share DOMAIN only · **cấm** overwrite |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/camera-tuan/ui/prototype/android/index.html` |
| proto flags | `?ship=1` · `?guest=1` · `?empty=1` · `?deny=1` · `?offline=1` · `?fail=1` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Deep link `/camera-tuan` → sheet `#sc-cam-patrol` / DES-MOB-CT-PATROL. Entry: tuan-duong / Field hub CTA «Camera tuần». Guest → `cpGuestGate` → login. Empty session → `emptyNoSession` → CTA mở ca (peer tuan-duong) · **không** invent open-session path. Leave → `leaveModal` stop scan. Peer `cam-patrol` **giữ** slug riêng · **cấm** merge. **Cấm** invent tab / `mfeStdUrl`. |
| route_b / route_c | không dùng |

IA: `(auth) → Field hub / tuan-duong → /camera-tuan #sc-cam-patrol · guest gate · session gate · scan/detect/confirm`.

AskQuestion: `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `kit_skip=yes` · `T-BE=n/a` · `2026-11-20T01:33:00.000Z`.

---

## Live gap → TL assign

| Surface | Gap | TL task |
|---------|-----|---------|
| iOS `#sc-cam-patrol` / DES-MOB-CT-* | new_page sheet · zones · live bind | **T-CT-IOS-01..06** pending |
| Android same | dual parity | **T-CT-AND-01..06** pending |
| GET sessions / check-ins · POST detect / edge-sync · GET detections · POST incidents · /files | BFF+BE live · reuse | **T-BE** **n/a** · **T-BFF** **n/a** |
| New BE / migration | **không** | Step 4b **SKIP** |
| Peer cam-patrol | share API only | **cấm** overwrite |

Gaps (carry SA/Design): **GAP-MOB-CT-01..06** → Dev close · cite T-CT-01..06.

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-CT | kit | design | **n/a** | — | kit mapped · CameraFinder approved · **không** `T-KIT-*` |
| **T-CT-IOS-01** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` | Shell `#sc-cam-patrol` · NavTitle · gates guest/empty · leaveModal · route_a wire |
| **T-CT-IOS-02** | ios | T-CT-IOS-01 | pending | `/agent-dev-ios` | CameraFinder + GPS Acc≤30 · source Camera/File · `modal-gps` · **cấm** fake GPS |
| **T-CT-IOS-03** | ios | T-CT-IOS-02 | pending | `/agent-dev-ios` | Scan toggle · cpModel/minScore · POST detect + edge-sync · captureList · ImageBase64 non-null · fail toast · **cấm** fake class |
| **T-CT-IOS-04** | ios | T-CT-IOS-03 | pending | `/agent-dev-ios` | Confirm/Skip · formSheet · POST incident + /files · DTO bind Title/RouteName/KmStart/DetectionId/HasGps |
| **T-CT-IOS-05** | ios | T-CT-IOS-04 | pending | `/agent-dev-ios` | Pattern B validation/offline banners · local queue · flush on reconnect · **cấm** invent offline API |
| **T-CT-IOS-06** | ios | T-CT-IOS-05 | pending | `/agent-dev-ios` | ApiClient paths · session prefill · Km stamp · `implement/ios.md` · xcodegen + xcodebuild dest **iPhone 17 Pro Max** PASS |
| **T-CT-AND-01** | android | SA · route_a | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` | Same shell · MainTab/field route · dual kit |
| **T-CT-AND-02** | android | T-CT-AND-01 | pending | `/agent-dev-android` | Same finder + GPS Acc≤30 · CameraX |
| **T-CT-AND-03** | android | T-CT-AND-02 | pending | `/agent-dev-android` | Same detect/edge + captureList |
| **T-CT-AND-04** | android | T-CT-AND-03 | pending | `/agent-dev-android` | Same confirm/sheet/incident |
| **T-CT-AND-05** | android | T-CT-AND-04 | pending | `/agent-dev-android` | Same banners + queue |
| **T-CT-AND-06** | android | T-CT-AND-05 | pending | `/agent-dev-android` | Same ApiClient · `implement/android.md` · `./gradlew :app:assembleDebug` PASS |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Live paths |
| **T-BE-MIG** | be | — | **n/a** | — | **không** migration |
| **T-BFF** | bff | — | **n/a** | — | catch-all đủ · **cấm** dedicated controller |
| **T-CT-QA-01** | qa | T-CT-IOS-06 · T-CT-AND-06 | pending | `/agent-qa-mobile` | Maestro slug `camera-tuan` · store PNG · scenarios · `yarn e2e-qa-mobile` **ok:true** · **chỉ** QA role |

**Serial Dev:** `/agent-dev-ios` (T-CT-IOS-01→06) → `/agent-dev-android` (T-CT-AND-01→06) · **cấm** gộp dual 1 task · **cấm** TL build/e2e/Step 4b.

**1 action = 1 feature.** Map SA: T-CT-01→*-01 · T-CT-02→*-02 · T-CT-03→*-03 · T-CT-04→*-04 · T-CT-05→*-05 · T-CT-06→*-06.

---

## T-CT-IOS-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `#sc-cam-patrol` · `mainCam` · `finder` · `cpModel` · `btnRun` · `cpMinScore` · `validationBanner` · `offlineBanner` · `emptyNoSession` · `cpGuestGate` · `captureList` · `formSheet` · `modal-gps` · `leaveModal` |
| DES | DES-MOB-CT-PATROL · FINDER · CAPTURES · CONFIRM · SKIP · SHEET · GUEST · EMPTY-SESSION · BANNERS · GPS-DENY |
| Pattern | sheet · finder+file · Pattern B banners |
| Inventory | title · modelIncident/Sign · btnRun · sourceCamera/File · finder+stamp · captureList · btnConfirm/Skip · formSheet · validation/offline · guest/emptySession |
| API | GET `patrol/sessions?status=Đang tuần&audience=self` · GET `patrol/sessions/{id}/check-ins` · POST `ai-vision/detect` · POST `ai-vision/edge-sync` · GET `ai-vision/detections/{id}` · POST `incident/incidents` · `/files` · App→Bff · Bearer · `X-Company-Id` · `X-Timezone` |
| OUT | invent camera-tuan ctrl · cameras* · detect-assets · ERP.* · cam-view / camera-connect · overwrite cam-patrol |

### Client contract

| Step | Spec |
|------|------|
| Appear | Auth gate → GET sessions · active first · empty → emptyNoSession CTA · guest → cpGuestGate |
| Finder | AVCapture · GPS Acc≤30 before stamp/detect · deny → modal-gps · **cấm** fake GPS |
| Scan | btnRun toggle · cpModel · cpMinScore · frame JPEG → base64 · POST detect Engine=`P1` ImageBase64 **non-null** · edge-sync khi on-device hit |
| Fail/empty frame | toast detectFail · detection card **nil** · **cấm** fake class · **cấm** POST null/omit ImageBase64 |
| Confirm | optional formSheet · POST incident bind DefectClass→Title · RouteLabel→RouteName · Km→KmStart · DetectionId · HasGps · files when attach |
| Skip | local dismiss · **không** API |
| Offline | offlineBanner · local queue detect/confirm · flush on reconnect · **cấm** invent offline API |
| Leave | leaveModal · stop scan · flush when online |
| Headers | Bearer · XCO forward-only · TZ display-local / write-UTC-ISO |

### Client outcome matrix (HARD)

| Outcome | UI / API |
|---------|----------|
| Camera+GPS OK + capture OK | JPEG→base64 · POST detect có `imageBase64` · card bind live DefectClass |
| Capture fail / empty / deny camera | toast detectFail · card nil · **cấm** fake class |
| Detect HTTP fail | toast lỗi · card nil · **cấm** fake 200 |
| Acc>30 / GPS deny | modal-gps + banner · block detect |
| Offline mid-scan | queue + offlineBanner · flush on reconnect |
| Confirm / Skip | incident POST or local dismiss |

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro Max' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done.

---

## T-CT-AND-* — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES / `#sc-cam-patrol` |
| Pattern | sheet · CameraX · **không** `AlertDialog` system |
| Likely | `presentation/feature/cameratuan` hoặc peer cam-patrol package riêng · MainTab field route |

Cùng T-CT-IOS-01..06 DoD · dual parity · Toast dual · **cấm** overwrite cam-patrol screen.

### Build DoD (Dev only)

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* / T-BFF (Step 4b — SKIP)

| | |
|--|--|
| Scope | Reuse Live GET/POST patrol · ai-vision · incident · files via BFF catch-all · **cấm** invent `CameraTuanController` |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| DoD | **n/a** this pack (no BE/BFF delta) |

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Route `/camera-tuan` · Field hub / tuan-duong CTA | show `#sc-cam-patrol` |
| Guest | `cpGuestGate` → login · **không** call domain |
| Empty session | `emptyNoSession` → CTA mở ca (peer tuan-duong) |
| cpModel | Segmented Sự cố / Biển báo |
| sourceCamera/File | Segmented Camera / file |
| btnRun | Start/Stop scan |
| Confirm | formSheet optional → POST incident |
| Skip | dismiss local |
| GPS deny | `modal-gps` |
| Offline / validation | Pattern B banners |
| Leave | `leaveModal` · stop scan |
| Peer cam-patrol | **giữ** · không navigate overwrite |

---

## Device AC map (PO → Dev)

| AC area | Cover |
|---------|-------|
| Entry / guest / empty session | T-CT-*-01 · US-01 |
| Finder / GPS Acc≤30 | T-CT-*-02 · US-02 · Device AC Camera+GPS |
| Detect / edge / captureList | T-CT-*-03 · US-03 |
| Confirm / Skip / formSheet | T-CT-*-04 · US-04 |
| Offline queue / banners | T-CT-*-05 · US-05 · Pattern B |
| ApiClient wire / stamp | T-CT-*-06 |
| E2E dual sim+emulator | T-CT-QA-01 only |

---

## Out of scope

- Peer overwrite `cam-patrol` · invent `api/v1/camera-tuan` · `cameras*` CRUD · `detect-assets`
- ERP.* · `mfeStdUrl` · cam-view / camera-connect / phan-anh / export
- Fake GPS / fake class / empty ImageBase64 server detect
- Dedicated BFF controller · Step 4b / migration · TL e2e/build

---

## Handoff → Dev / QA

| Field | Value |
|-------|-------|
| feature / packKind | `camera-tuan` / **`sheet`** |
| route_confirm | **route_a** |
| Tasks | `T-CT-IOS-01..06` · `T-CT-AND-01..06` · `T-BE-*` **n/a** · `T-BFF` **n/a** · `T-KIT` **n/a** · `T-CT-QA-01` queued |
| `devSlash` | iOS `/agent-dev-ios` · Android `/agent-dev-android` |
| STATUS | `specs/camera-tuan/STATUS.md` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` (**không** chain turn này · roleOnly=team_lead · **GAP-PKT-ROLE-01**) |
| compact | `handoff/team_lead-compact.md` |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | 2026-11-20T01:33:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:camera-tuan-tl-20261120 |
| priorSa | sa-compact · confirmed · sha256:camera-tuan-sa-20261120 |
| priorDesign | design-compact · confirmed |
| priorPo | po-compact · confirmed |
| priorDa | data_analy-compact · confirmed · bff sha256:camera-tuan-bff-20261120 |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
