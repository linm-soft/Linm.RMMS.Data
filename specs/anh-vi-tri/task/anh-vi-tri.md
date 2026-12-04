# Team lead — Task — anh-vi-tri (Chụp ảnh kèm tọa độ / PhotoGeo)

| Field | Value |
|-------|-------|
| feature | `anh-vi-tri` |
| title | [Mobile] Chụp ảnh kèm tọa độ |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO+Design+SA · native BY-URL sheet `#sheet-pgc` · **cấm** Kind A–G web / Grid / Report / invent tab / `mfeStdUrl`) |
| stack | `native_dual` |
| Feature Kind | **sheet** · `DES-MOB-PGC` · `#sheet-pgc` · BY-URL `/anh-vi-tri` |
| route_confirm | **route_a** — host PhotoRow `openCapture('photo-geo')` → present `#sheet-pgc` · Use/Cancel → host · **cấm** invent tab / deep-link web / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/anh-vi-tri` · **cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa` web · **cấm** e2e ở TL |
| prior · data_analy | **confirmed** · `_data-analy/anh-vi-tri-control-hint.md` · `anh-vi-tri-bff-endpoints.md` · `anh-vi-tri-action-tree.md` · `anh-vi-tri-real-data.md` · contentHash `sha256:anh-vi-tri-control-hint-20261120` · handoff `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `task_13d3c69f` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · GAP-MOB-AVT-DUAL-01 **closed** · `task_4a28c2c9` · `handoff/design-compact.md` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · GAP-PGC-BE-01 / DETECT-01 **CLOSED P1** · Step 4b **N/A** · `task_4d299def` · `handoff/sa-compact.md` |
| taskId | `task_c7d5bbd4` |
| updatedAt | `2026-11-20T11:20:00.000Z` |
| thisAction | **PhotoGeo sheet** `#sheet-pgc` only · still → gim 1 pin → meta → map HITL → FileService `purpose=photo-geo-capture` → host `attachmentId`+object coords · **cấm** gộp `chup-hien-truong` / `camera-tuan` / `patrol-pin` / `phan-anh` form · **≠** overwrite peer `photo-geo-capture` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/anh-vi-tri*` / `photo-geo*` / `AnhViTriController` · ERP.* · WebView HTML · `mfeStdUrl` · multi-pin · fake attachmentId/coords · photographer EXIF = object · invent Incident object columns · `scaffold_new` · TL chạy Step 4b / migration / e2e / `yarn build` / `yarn start:std` · gộp iOS+Android 1 task id · overwrite `photo-geo-capture` module.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · File NuGet + proxy catch-all · **T-BFF n/a** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · File + AiVision + Incident + Patrol · **cấm ERP.*** · Step 4b **N/A** (sidecar · MediaIds/HasGps only) |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `POST files/init` · `PUT files/{id}/object` · `POST files/commit` · `GET files/{id}/object` · `purpose=photo-geo-capture` · optional `POST ai-vision/detect` (object Lat/Lng HITL) · `GET patrol/sessions` · host `POST incident/incidents` MediaIds · HasGps |
| kit | reuse dual — SheetTitle · ImagePreviewFullBleed · Shutter · ImageTapPin · ListRow RO · MapPinSheet · Primary/Secondary · Modal GPS deny `DES-MOB-GPS-DENY` · Banner/Toast · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **none** |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| peer | `photo-geo-capture` **keep wire** · share File/HITL only · **cấm** delete/rename peer · feature slug BY-URL = `anh-vi-tri` |
| Step 4b | **N/A** — GAP-PGC-BE-01 CLOSED P1 sidecar · **cấm** TL `/new-endpoint` / `/database-migration` · T-BE n/a |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: host **phan-anh** / **chup-hien-truong** / **field-reflect** PhotoRow `openCapture('photo-geo')` → **present sheet** `#sheet-pgc` `DES-MOB-PGC` (route id BY-URL `/anh-vi-tri`). **Không** hub tuần đường. CTA **Dùng ảnh** → return `{attachmentId, objectLat, objectLng, …}` dismiss · **Hủy** → dismiss no payload. GPS deny → modal reuse `DES-MOB-GPS-DENY`. Offline compute OK · upload queue · **cấm** fake attachmentId. Shell Tab **giữ** · pack `tabs: none` (`GAP-TAB-01`). **Cấm** invent tab · **cấm** deep-link web / `mfeStdUrl`. |
| route_b | — không dùng |
| route_c | — không dùng |

IA lock (design · ux-analy · SA): `(auth) → host screen → present anh-vi-tri (#sheet-pgc) · Use/Cancel = host`. **Cấm** `TabView` / M3 `NavigationBar` thay shell.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=none` · `be_repo_confirm=rmms` · `2026-11-20T11:20:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sheet-pgc` · slug `anh-vi-tri` | **DELTA** — ship/wire sheet BY-URL · still+gim+meta+HITL+files · entry host PhotoRow · **≠** overwrite peer `photo-geo-capture` (reuse module OK · route alias OK) | **T-IOS-AVT** |
| Android `#sheet-pgc` · slug `anh-vi-tri` | **DELTA** — dual same · zones 1-1 proto | **T-AND-AVT** |
| `files/*` purpose=`photo-geo-capture` | BFF File NuGet + proxy · App→Bff only · sidecar object coords | **T-AVT-API** (gộp trong T-IOS/T-AND wire) |
| optional `POST ai-vision/detect` | object Lat/Lng = HITL · conf>30m → no detect (GAP-PGC-DETECT-01) | wire optional · **không** chặn P1 |
| host MediaIds · HasGps | Incident create live · **không** object lat columns | **reuse** host |
| Mobile.Bff proxy | catch-all + File đủ | **T-BFF n/a** |
| Schema / MIG | sidecar only · Step 4b N/A | **T-BE-AVT-MIG n/a** |
| Kit dual | map Design · kit_missing **none** | **T-KIT n/a** |
| Host PhotoRow entry | openCapture('photo-geo') → sheet · **cấm** reimplement hosts | Dev entry wire |
| multi-pin / fake id / EXIF=object | OUT | **cấm** P1 |
| Sibling chup-hien-truong / camera-tuan / patrol-pin / phan-anh form | OUT | **cấm** gộp / start |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-AVT | kit | — | **n/a** | — | Kit **đã map dual** · Design `kit_missing_confirm` **none** — **không** giao Dev kit |
| **T-IOS-AVT** | ios | SA · route_a | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship/wire `#sheet-pgc` BY-URL `anh-vi-tri` · still → gim1 → meta → HITL → files commit · host entry · GPS deny · offline queue · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` · covers T-AVT-01…06 |
| **T-AND-AVT** | android | SA · route_a · serial sau iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · zones 1-1 (`GAP-MOB-AVT-DUAL-01`) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-AVT** | be | — | **n/a** | — | GAP-PGC-BE-01 CLOSED · sidecar · **cấm** invent path/DTO/columns · **cấm** Step 4b / MIG |
| **T-BE-AVT-MIG** | be | — | **n/a** | — | Step 4b **N/A** · **cấm** `/database-migration` · **cấm** invent `rmms_anh_vi_tri` |
| T-BFF-AVT | bff | — | **n/a** | — | File NuGet + proxy catch-all đủ · **cấm** `AnhViTriController` |
| T-QA-AVT | qa | T-IOS-AVT · T-AND-AVT | pending | `/agent-qa-mobile` | AC slug `anh-vi-tri` · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/anh-vi-tri` · **cấm** sibling in-scope · **cấm** `yarn e2e-qa` web |
| T-QA-TAB-01 | qa cite | Dev dual | pending | `/agent-qa-mobile` | Shell Tab **giữ** · pack `tabs: none` · host active · **cấm** invent (`GAP-TAB-01`) |

**1 action = 1 feature.** **Cấm** gộp sibling vào task file này như in-scope implement. Serial Dev: iOS → Android · **cấm** 1 id gộp hai OS. T-BE **n/a** · **không** chặn P1 client (SA · Step 4b N/A).

### Sub-scope map (SA → Dev)

| SA / flow id | Covered by |
|--------------|------------|
| T-AVT-01 sheet+entry host | T-IOS-AVT · T-AND-AVT |
| T-AVT-02 camera still + shutter + GPS | T-IOS-AVT · T-AND-AVT |
| T-AVT-03 gim 1 pin + meta rows | T-IOS-AVT · T-AND-AVT |
| T-AVT-04 map HITL confirm | T-IOS-AVT · T-AND-AVT |
| T-AVT-05 files init/PUT/commit + Use payload | T-IOS-AVT · T-AND-AVT |
| T-AVT-06 detect optional + banners + offline | T-IOS-AVT · T-AND-AVT (App→Bff only) |

---

## T-IOS-AVT — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-PGC` · `DES-MOB-GPS-DENY` · `#sheet-pgc` · BY-URL `/anh-vi-tri` |
| Pattern | **Sheet** present from host · frame proto 390×844 · map `ui/html-to-native-map.md` |
| Peer | Reuse `PhotoGeo` / `photo-geo-capture` module OK nếu đã ship · **cấm** delete peer · route/entry slug = `anh-vi-tri` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| sheetTitle | SheetTitle | **Chụp ảnh kèm tọa độ** · `#sheet-pgc` |
| capturePreview | ImagePreviewFullBleed | `#capture-preview` · EXIF+IMU sidecar |
| btnShutter | Shutter | `#btn-shutter` · still only · **cấm** continuous |
| gimPin | ImageTapPin | `#gim-pin` · **1 điểm** · **cấm** multi |
| rowKey | ListRow RO | Key / attachmentId placeholder |
| rowPhotogGps | ListRow RO | **Vị trí đã chốt** · photographer · ≠ object |
| rowDistance | ListRow RO | Khoảng cách ước lượng · on-device · cameraHeightM=1.5 |
| rowObjectCoord | ListRow RO | Tọa độ vật thể · after HITL |
| mapConfirm | MapPinSheet | `#map-confirm` · HITL bắt buộc · reuse ban-do |
| btnConfirmMap | PrimaryButton | Xác nhận vị trí |
| btnUse | PrimaryButton | `#btn-use` · return attachmentId+object coords |
| btnCancel | SecondaryButton | `#btn-cancel` · dismiss |
| gpsDeny | Modal | `DES-MOB-GPS-DENY` · `#modal-gps` · **cấm** fake |
| validation | Banner | `#validation-banner` · conf>30m · fail upload |

### Device / API AC (Dev DoD)

1. GPS photographer + EXIF · deny modal · **cấm** fake
2. Camera still · gim **1** pin · IMU sidecar · cameraHeightM=1.5
3. Map HITL = SSOT object · conf ≤30 m · >30m → no detect / banner
4. Offline compute OK · upload queue · **cấm** fake attachmentId
5. JWT files/* · **cấm** resign URL · **cấm** client objectKey
6. Return host: `attachmentId` + object lat/lng · photographer ≠ object
7. Entry: host PhotoRow `openCapture('photo-geo')` · phan-anh / chup-hien-truong / field-reflect

### Out

- invent `anh-vi-tri*` / `photo-geo*` API · AnhViTriController · ERP.* · mfeStdUrl · multi-pin · overwrite peer · Step 4b

---

## T-AND-AVT — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same as iOS · dual 1-1 proto Android |
| Pattern | Sheet / bottom sheet Compose · **cấm** invent Material3 alert |
| Peer | Reuse photo-geo module OK · slug `anh-vi-tri` |
| DoD | Same AC/API as T-IOS-AVT · `assembleDebug` PASS · `implement/android.md` |

---

## T-BE / T-BFF — n/a

| id | status | note |
|----|--------|------|
| T-BE-AVT | **n/a** | Sidecar + MediaIds/HasGps · GAP-PGC-BE-01 CLOSED · **không** object columns |
| T-BE-AVT-MIG | **n/a** | Step 4b **N/A** |
| T-BFF-AVT | **n/a** | File NuGet + proxy · **cấm** AnhViTriController |

---

## Handoff next

1. `/agent-dev-ios` — **T-IOS-AVT** (preferred first)
2. `/agent-dev-android` — **T-AND-AVT**
3. `/agent-qa-mobile` — **T-QA-AVT** · e2eQa queued · **cấm** e2e ở TL/Dev trừ QA

**roleOnly stop** · GAP-PKT-ROLE-01 · compact `handoff/team_lead-compact.md`.
