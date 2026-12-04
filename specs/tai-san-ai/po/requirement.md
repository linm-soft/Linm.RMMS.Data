# PO — Requirement — tai-san-ai (mobile · Camera AI detect sheet)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai` |
| title | [Mobile] Camera AI |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO confirm · data-analy · BY-URL `/tai-san/ai`) |
| formPattern | **Camera AI sheet** (Pattern B · CTA luôn bật trừ `detecting` · GPS Acc≤30 / deny báo lúc submit) |
| stack | `native_dual` |
| thisAction | **Sheet detect** `#sc-tai-san-ai` · zones `AA-01`…`AA-09` · capture · GPS · SearchInput route · upload → POST `detect-assets` → Draft → push HITL · **cấm** confirm/dismiss trên slug · **cấm** invent asset-ai/tai-san-ai controller · Excel · ERP.* · mfeStdUrl |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_0e74d298` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-ai` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` ở role PO |
| prior | data-analy **confirmed** · `specs/_data-analy/tai-san-ai-control-hint.md` · `tai-san-ai-bff-endpoints.md` · `tai-san-ai-action-tree.md` · `tai-san-ai-real-data.md` · handoff `data_analy-compact.md` · contentHash `sha256:tai-san-ai-control-hint-20261120` + `sha256:tai-san-ai-real-data-20261120` · **hash skip** — **cấm** re-scan demo HTML / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) · SSOT = `_data-analy/tai-san-ai-*` (**không** `specs/tai-san-ai/_data-analy/`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T05:15:00.000Z` |
| taskId | `task_0e74d298` |

**Cấm:** invent `api/v1/asset-ai` / `api/v1/tai-san-ai` · Finance `api/v1/assets` · ERP.* · Domains/Master · `mfeStdUrl` · Excel/export · auto vào sổ · confirm/dismiss trên slug · gộp collect/HITL/cam-patrol · fake GPS · `mock://` ImageUrl · gõ tay lat/lng · system alert · ship demo rows khi BFF OK · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · overwrite peer `asset-ai` / `web-rmms-asset-ai`.

## 1. Goal

Màn **Camera AI** native dual (iOS SwiftUI + Android Compose): sheet detect Pattern B — chụp ảnh · GPS RO Acc≤30 · SearchInput tuyến · optional ca tuần · nearby warn · CTA **Gửi nhận diện** → uploads → POST `ai-vision/detect-assets` → toast `Đã gửi nhận diện · {Code}` → push sibling `tai-san-ai-hitl`. Persona: tuần đường · hiện trường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent controller · WebView HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `tai-san-ai` = `#sc-tai-san-ai` sheet detect only. Capture / GPS / route search / upload / Pattern B / POST detect = **cùng slug** — **không** enqueue (`GAP-MOB-ACT-07`). Confirm/dismiss = **sibling enqueue** `tai-san-ai-hitl` (`GAP-MOB-TSAI-HITL-01` / `GAP-MOB-ACT-02`). Success cancel back = **reuse** hub `tai-san` — **không** start (`GAP-MOB-ACT-06`). Peer P1 `asset-ai` + web `AssetAiDetectPage` = cite chrome/API only · **không** overwrite.

Entry: hub `tai-san` tile **Camera AI** → push `#sc-tai-san-ai`. Route web SSOT `/tai-san/ai` · alias `/asset/ai`.

## 2. changeScope `new_page`

Pack **sheet mới** theo data-analy (`changeScope=new_page` · BY-URL `/tai-san/ai` · web `AssetAiDetectPage`). Native greenfield khớp SSOT. Demo HTML pack = **N/A** (STATUS) — Design tạo dual prototype từ zones `AA-*` + LOOKUP peer · **không** re-scan demo crawl (`GAP-PO-DEMO-RESCAN-01`).

**Delta vs peer `asset-ai` (cite · không overwrite):** BY-URL slug `tai-san-ai` · hub `tai-san` · Pattern B (CTA chỉ khóa lúc `detecting` · GPS deny **lúc submit**) · SearchInput route live · uploads bắt buộc ImageUrl · sibling HITL `tai-san-ai-hitl` (không `det-hitl` P1 name).

## 3. DoD (đo được)

1. Dual native push `#sc-tai-san-ai`: TopBar title **Camera AI** · back → hub `tai-san` · zones `AA-01`…`AA-09` · guest/errBanner/toast · Frame proto iOS 390×844 · Android 412×915 · copy VN LOOKUP parity · **cấm** lệch field bind (`GAP-MOB-ALIGN-01`).
2. Guest: EmptyChrome «Đăng nhập…» + CTA **Đăng nhập** → login · **không** GET/POST detect.
3. Appear signed-in: start GPS · optional GET `patrol/sessions` · **cấm** demo rows SSOT khi BFF OK.
4. **Pattern B** (`GAP-MOB-TSAI-VAL-01`): CTA **Gửi nhận diện** luôn bật trừ `detecting` · first submit set `validationAttempted` → BannerDanger `string[]` + inline · **không** khóa CTA trước vì thiếu field/GPS.
5. Photos `AA-03` PhotoRow * · `openCapture('tai-san-ai')` → POST uploads/init + PUT object → `ImageUrl` thật · **cấm** `mock://` (`GAP-MOB-TSAI-MEDIA-01` / `GAP-MOB-TSAI-CAP-01`).
6. GPS `AA-04` Text RO * Lat/Lng · Acc · retry · Acc>30 / deny → báo **lúc submit** · **cấm** fake · **cấm** gõ tay · BE reject 0,0 (`GAP-MOB-TSAI-GPS-01`).
7. Route `AA-05` **SearchInput** * ← GET `integration/road-routes/search` · **không** seed · 0 match → `--` · invalid on submit (`GAP-MOB-TSAI-ROUTE-01`).
8. PatrolTrip `AA-06` optional ← GET `patrol/sessions` · ignore fail.
9. Nearby `AA-07` optional soft banner ← GET `ai-vision/asset-candidates/nearby` · empty = ok.
10. Submit `AA-08` → upload (nếu chưa) · POST `ai-vision/detect-assets` · busy disable CTA · 200 → toast `Đã gửi nhận diện · {Code}` · push `tai-san-ai-hitl` (+ Id) · fail → toast/banner · giữ form · **cấm** fake ok (`GAP-MOB-TSAI-DET-01`).
11. Cancel `AA-09` / Back → hub `tai-san` (clean) · dirty leave in-app modal nếu cần · **cấm** system alert.
12. Confirm/dismiss **OUT** slug — sibling `tai-san-ai-hitl` enqueue (`GAP-MOB-TSAI-HITL-01`).
13. SCORE % chrome = Design chốt (`GAP-MOB-TSAI-SCORE-01`) — PO không ship hardcode % demo.
14. Kit reuse: `LinmTopBar` · PhotoRow/Camera · SearchInput phone · GPS row · `LinmPrimaryButton` · Secondary · `LinmToast` · BannerDanger · EmptyChrome. Thiếu kit → `kit_missing_confirm` — **cấm** `kit_skip` (`GAP-MOB-ACT-05`).
15. Typography: label/section **13** · field/value **≥16**.
16. App chỉ `{BffPrefix}` · Bearer Keychain / Encrypted · **cấm** biết RMMS `:5101`.
17. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
18. QA (role sau): Maestro slug `tai-san-ai` only · login → hub → tile Camera AI → capture → Pattern B → detect · store PNG `qa/store/tai-san-ai` · **cấm** `yarn e2e-qa` web.
19. BE align: **không** endpoint mới — reuse AiVision uploads + detect-assets + Integration + Patrol. Step 4b **N/A** · **cấm** PO migration. **Cấm** invent controller · Excel (`GAP-MOB-TSAI-TOOL-01`).
20. CTX `docs/context/features/tai-san-ai.md` created from peer (`GAP-MOB-TSAI-CTX-01` closed).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/tai-san-ai.md` | sheet detect · peer cite `asset-ai.md` · `web-rmms-asset-ai.md` (**không** overwrite) |
| CTX-02 | `docs/context/features/tai-san.md` | parent hub entry tile Camera AI |
| DEM | **N/A** (STATUS) · web zones `AA-01`…`AA-09` SSOT `AssetAiDetectPage.tsx` | Design tạo dual pack proto |
| DEM-pack | `specs/tai-san-ai/ui/prototype/{ios,android}/index.html` | Design next · `#sc-tai-san-ai` |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/tai-san-ai-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/tai-san-ai-bff-endpoints.md` | BFF uploads + detect |
| DA-03 | `specs/_data-analy/tai-san-ai-action-tree.md` | detect sheet · HITL sibling |
| DA-04 | `specs/_data-analy/tai-san-ai-real-data.md` | §A+§B bind · map none · detect-once |
| HC-01 | `specs/tai-san-ai/handoff/data_analy-compact.md` | prior compact |
| WEB | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetAi/AssetAiDetectPage.tsx` | web SSOT zones |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `/tai-san/ai` | SSOT URL |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | AiVision proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP AiVision · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / PhotoRow / Primary / Toast |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + compact (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B (**cấm** re-scan HTML). UNCLEAR = **none**.

| Field / zone | VN | controlHint | Required | Kit | Notes |
|--------------|----|-------------|----------|-----|-------|
| pageTitle | Camera AI | Text | * | `LinmTopBar` | LOOKUP |
| navBack `AA-01` | Quay lại | BackButton | * | `LinmTopBar` | → hub `tai-san` |
| section `AA-02` | Chụp tài sản / thiết bị mới | SectionLabel | | SectionLabel | size **13** |
| photos `AA-03` | (ảnh) | PhotoRow | * | camera | local → uploads → `ImageUrl` |
| addPhoto | (camera) | CameraButton | * | `#i-camera` | `openCapture('tai-san-ai')` |
| gps `AA-04` | Vị trí định vị | Text RO | * | readonly | Lat/Lng · Acc · retry · **cấm** gõ tay |
| route `AA-05` | Tuyến đường | **SearchInput** | * | phone search | road-routes/search · **không** seed |
| patrolTrip `AA-06` | Ca tuần | Text | | caption/select | optional sessions |
| nearbyWarn `AA-07` | Cảnh báo gần | Banner soft | | banner | optional nearby |
| btnSend `AA-08` | Gửi nhận diện | PrimaryButton | * | `LinmPrimaryButton` | always on · only `detecting` disable · POST |
| btnCancel `AA-09` | Hủy | SecondaryButton | | secondary | → hub |
| errBanner | (lỗi validate) | BannerDanger `string[]` | | alert | Pattern B |
| toastOk | Đã gửi nhận diện · {Code} | Toast | * | `LinmToast` | after 200 |
| toastErr | (lỗi mạng / 422) | Toast | * | `LinmToast` | **cấm** fake ok |
| guestGate | Đăng nhập… | EmptyChrome | * | empty | → login |
| SCORE % | (độ tin cậy) | — | | Design | **chốt ẩn/hiện** — không hardcode demo % |

**tabs:** none (`GAP-TAB-01`) — 1 surface sheet detect. **toolbar/export:** none.

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| Upload init | POST | `ai-vision/uploads/init` | **yes** — `AA-03` |
| Upload object | PUT | `ai-vision/uploads/{id}/object` | **yes** — → `ImageUrl` |
| Detect | POST | `ai-vision/detect-assets` | **yes** — `AA-08` |
| Search tuyến | GET | `integration/road-routes/search` | **yes** — `AA-05` |
| Prefill ca (opt) | GET | `patrol/sessions` | optional · ignore fail |
| Nearby (opt) | GET | `ai-vision/asset-candidates/nearby` | optional · soft |
| GPS / camera | — | — | device · **không** API |
| Confirm / dismiss | POST | `ai-vision/asset-candidates/{id}/…` | **OUT** — HITL sibling |
| Back / toast | — | — | local UI |

**Cấm** invent `asset-ai` / `tai-san-ai` controller · Finance assets · Excel · app `:5101` · road-assets create trên slug này.

### Detect body map (P1) — `DetectAssetsRequest`

| UI | → Wire | Required |
|----|--------|----------|
| photos `AA-03` | `ImageUrl` (sau upload) | yes |
| gps `AA-04` | `Lat` · `Lng` · Acc | yes (Acc≤30 on submit) |
| route `AA-05` | `RouteId` · `RouteLabel` | yes |
| patrolTrip `AA-06` | `PatrolTripId` | no |
| (response) | `Code` · candidates Draft | toast + HITL nav |

## 7. Open questions — PO chốt (autoApprove=ON)

| ID | Question | Decision (PO) |
|----|----------|----------------|
| packKind | sheet vs peer | **Chốt packKind=`sheet`** (BY-URL + STATUS + data-analy). Peer `asset-ai` = cite only · **không** overwrite. |
| Pattern B | CTA disable early? | **CTA luôn bật** trừ `detecting` · validate + GPS Acc/deny **lúc submit** · banner `string[]`. |
| GAP-MOB-TSAI-GPS-01 | GPS | Acc≤30 on submit · **cấm** fake / gõ tay · **không** khóa CTA trước. |
| GAP-MOB-TSAI-ROUTE-01 | Route UI | SearchInput + live search · no seed · 0 match → `--`. |
| GAP-MOB-TSAI-MEDIA-01 | Upload | **Required** uploads → ImageUrl · **cấm** mock://. |
| GAP-MOB-TSAI-HITL-01 | Confirm? | **OUT** slug · **enqueue** sibling `tai-san-ai-hitl`. |
| GAP-MOB-TSAI-TOOL-01 | Excel? | **N/A** · **cấm** invent export. |
| GAP-MOB-TSAI-SCORE-01 | SCORE % | **Design chốt** ẩn/hiện chrome — PO không ship demo %. |
| GAP-MOB-TSAI-CTX-01 | CTX missing | **Closed** — wrote `tai-san-ai.md` from peer. |
| Sibling enqueue | HITL only | **yes** `tai-san-ai-hitl` · capture/GPS/upload/detect = cùng slug (`GAP-MOB-ACT-06/07`). |
| Step 4b | New API? | **N/A** reuse AiVision — **cấm** PO migration. |
| UNCLEAR fields | — | **none** — hash skip · **cấm** re-crawl (`GAP-PO-DEMO-RESCAN-01`). |

## 8. Screens (REQUIRED)

| Surface | Demo | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|------|---------|----------|------------------------------|------------|
| Camera AI | `#sc-tai-san-ai` · zones `AA-01`…`AA-09` · iOS + Android · DEM **N/A** | **Sheet** (packKind sheet · **không** Modal pack · **không** list) | detect (Pattern B) | capture · GPS · SearchInput routes · uploads · Pattern B · POST detect · toast · push HITL · back hub | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack này: HITL confirm/dismiss UI · collect manual · adjust · list/detail · cam-patrol · Excel · invent path · mfeStdUrl.

Reuse only: hub `tai-san` (entry + cancel) · peer cite `asset-ai` · kit map · HITL sibling enqueue.

Frame: iOS 390×844 · Android 412×915 · safe area · content không đè notch / home indicator / `LinmTabBar`.

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Màn mở · upload/detect fail → toast/banner · **cấm** fake 200 |
| AC-D-02 | GPS deny / Acc>30 | Báo **lúc submit** · Pattern B · **cấm** fake lat/lng · **cấm** gõ tay · CTA vẫn bật trước submit |
| AC-D-03 | Leave dirty | Back/Hủy với ảnh/route đã chọn → leave modal in-app · **cấm** native alert |
| AC-D-04 | Native alert | **Cấm** `UIAlert` / `AlertDialog` / `window.alert`. Toast / Banner / Modal kit |
| AC-D-05 | Keyboard | SearchInput · keyboard không đè CTA |
| AC-D-06 | Safe area | TopBar + scroll + CTA không đè notch / home indicator |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | **N/A** chrome · **cấm** «Có mạng» · **cấm** tap-cycle |
| AC-D-09 | Token | Bearer Keychain / Encrypted · app chỉ `{BffPrefix}` |
| AC-D-10 | Tab / swipe | `tabs: none` · shell tab giữ · **cấm** invent segment |
| AC-D-11 | Camera | Permission deny → toast/in-app · **không** crash · slot `tai-san-ai` · upload thật |
| AC-D-12 | Push | **N/A** |
| AC-F-01 | Appear | Guest gate **hoặc** start GPS · optional session |
| AC-F-02 | Route 0 match | `--` · Pattern B on submit · **cấm** seed |
| AC-F-03 | Pattern B | First submit → banner + inline · CTA only disable when `detecting` |
| AC-F-04 | Detect ok | POST · toast Code · push `tai-san-ai-hitl` |
| AC-F-05 | Detect fail | Toast/banner · giữ form · **cấm** fake ok |
| AC-F-06 | Dual parity | iOS + Android **cùng** AA-* · **cấm** lệch bind (`GAP-MOB-ALIGN-01`) |
| AC-F-07 | Entry | Hub tile Camera AI → push owner · **cấm** toast-only sau ship |
| AC-F-08 | Media | uploads → ImageUrl · **cấm** mock:// |
| AC-F-09 | Excel / FilterBar | **N/A** · **cấm** invent |
| AC-F-10 | HITL | confirm/dismiss **không** trên slug · sibling only |

Typography: label **13** · field value **≥16**.

## 10. Leave / alert (REQUIRED)

| Case | UI |
|------|-----|
| Back / Hủy dirty | Modal leave in-app · stay / go hub |
| Back clean | pop → `tai-san` |
| Guest | Empty + Đăng nhập → login |
| Validate fail | BannerDanger `string[]` + inline · **cấm** system alert |
| GPS deny / Acc on submit | error string trong Pattern B · **cấm** system alert |
| Upload / detect fail | `LinmToast` / banner · **cấm** fake ok |
| Detect ok | `LinmToast` `Đã gửi nhận diện · {Code}` · push HITL |

## 11. Action tree (REQUIRED · 1 action = 1 feature)

```
tai-san
└── tai-san-ai                       ← hub tile Camera AI · owner · this turn
    ├── (auth gate / login)          ← cùng slug · **cấm** enqueue
    ├── (GPS / capture / upload)     ← cùng slug · **cấm** enqueue
    ├── (route search / sessions)    ← cùng slug · **cấm** enqueue
    ├── (Pattern B + POST detect)    ← cùng slug · **cấm** enqueue
    ├── (leave modal)                ← chrome · **cấm** enqueue
    ├── tai-san                      ← cancel · reuse · **không** start
    └── tai-san-ai-hitl              ← after detect ok · **enqueue** sibling
```

| feature | share | enqueue |
|---------|-------|---------|
| `tai-san-ai` | unique owner sheet detect | **this turn** |
| `tai-san` | reuse hub | **không** start |
| `tai-san-ai-hitl` | sibling HITL confirm/dismiss | **enqueue** (không implement turn này) |
| peer `asset-ai` | cite only | **không** overwrite |
| collect / Excel / cam-patrol | — | **không** enqueue |

## 12. Handoff → Design

- Write dual prototype `ui/prototype/{ios,android}/index.html` · `#sc-tai-san-ai` · zones `AA-*` · Pattern B · SearchInput route · GPS RO · PhotoRow · toast/banner.
- Kit map §5 · **cấm** invent Excel/FilterBar/FAB · **cấm** HITL confirm UI trên pack.
- SCORE % chrome chốt (`GAP-MOB-TSAI-SCORE-01`).
- reviewUrl file:// sau Design · peerStdUrl= — (**cấm** mfeStdUrl).
- Next slash: `/agent-design-mobile` (pending đến lượt).

## 13. Handoff → SA / Dev / QA (ids only)

- SA: giữ AiVision uploads + detect-assets · Integration · Patrol · **không** migration · **cấm** invent controller · **cấm** ERP.*.
- Dev: dual implement · BFF live · Pattern B · GPS Acc≤30 · uploads · POST detect · push HITL · **cấm** mock SSOT.
- QA: Maestro slug only · e2e-qa-mobile · store `qa/store/tai-san-ai`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T05:15:00.000Z` |
| contentHash | sha256:tai-san-ai-po-20261120a |
| sources | data_analy-compact · control-hint · real-data · action-tree · AssetAiDetectPage AA-* · peer asset-ai + web-rmms-asset-ai |
| versionGate | ok |
| taskId | `task_0e74d298` |
| status | confirmed |
| changeScope | new_page |
| packKind | sheet |
| formPattern | Camera AI sheet (Pattern B) |
| autoApprove | ON |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
