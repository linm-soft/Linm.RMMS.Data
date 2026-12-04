# PO — Requirement — chup-hien-truong (mobile sheet→screen)

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| title | [Mobile] Chụp hiện trường (Nhận diện mặt đường) |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`sheet`** (BY-URL/STATUS · surface = **full screen** `#sc-vis-capture` `DES-MOB-VIS-CAPTURE` · **cấm** bottom-sheet chrome / `#sheet-*`) |
| stack | `native_dual` |
| thisAction | **Chụp hiện trường / VIS** only · PhotoRow · GPS gate · detect · Gắn/Bỏ qua · owner slug `chup-hien-truong` · **cấm** gộp `camera-tuan` / `cam-patrol` / `anh-vi-tri` / `phan-anh` / overwrite peer `vis-capture` |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_b2f1d668` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON queued QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/chup-hien-truong` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` / e2e ở PO |
| prior | data-analy **confirmed** · `specs/_data-analy/chup-hien-truong-control-hint.md` · `chup-hien-truong-bff-endpoints.md` · `chup-hien-truong-action-tree.md` · `chup-hien-truong-real-data.md` · contentHash `sha256:chup-hien-truong-control-hint-20261120` · real-data `sha256:chup-hien-truong-real-data-20261120` · compact `handoff/data_analy-compact.md` · **hash skip** — **cấm** re-scan demo (`GAP-PO-DEMO-RESCAN-01`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T02:45:00.000Z` |
| taskId | `task_b2f1d668` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/chup-hien-truong*` · ERP.* · Domains/Master · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · watermark «Gói N» · fake lat/lng · gõ tay tọa độ · class giả khi fail · nhận diện on-device · Excel/export toolbar · enqueue Gắn/Bỏ qua/detect/camera/GPS (`GAP-MOB-ACT-07`) · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · overwrite peer `vis-capture` / `web-rmms-vis-capture`.

## 1. Goal

Màn **Nhận diện mặt đường** native dual (iOS SwiftUI + Android Compose) — BY-URL slug **`chup-hien-truong`**: từ tab Vấn đề — chụp ảnh hiện trường (still PhotoRow) + GPS chốt → server nhận diện → phân loại/mức → **Gắn sự cố** hoặc **Bỏ qua**. Persona: Tuần đường · hiện trường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent path · WebView · `mfeStdUrl`.

**1 action = 1 feature.** Slug `chup-hien-truong` = screen `#sc-vis-capture` `DES-MOB-VIS-CAPTURE`. Same wire peer `vis-capture` (share API domain) — **không** overwrite peer. **Cấm** gộp `camera-tuan` / `cam-patrol` / `anh-vi-tri` / `phan-anh` (`GAP-MOB-ACT-01/02`). Photo / GPS / detect / Gắn / Bỏ qua = **cùng slug** — **cấm** enqueue (`GAP-MOB-ACT-07`).

Entry: `van-de` / `incident-list` banner `.vn-banner` «Nhận diện mặt đường» `#i-camera` · also AI hub chip (`shared_action` · **không** enqueue).

## 2. changeScope `new_page`

Pack **sheet→screen mới** theo data-analy (`changeScope=new_page` · BY-URL sheet). Native owner slug `chup-hien-truong` greenfield · web `VisCapturePage` SSOT · peer `vis-capture` keep. Delta Design/Dev = ship full `#sc-vis-capture` dual + wire BFF + route `/chup-hien-truong`. Demo packet **N/A** → Design tạo `specs/chup-hien-truong/ui/prototype/{ios,android}/index.html` + reviewUrl trước Approve (**GAP-MOB-CHT-DUAL-01**). Frame proto iOS 390×844 · Android 412×915 · **parity copy** (iOS back «Vấn đề» + chevron · Android icon-btn OK · Android **bắt buộc** section «Ảnh hiện trường» + CTA «Bỏ qua»).

## 3. DoD (đo được)

1. Dual native: iOS + Android — **cùng** zone `#sc-vis-capture` `DES-MOB-VIS-CAPTURE`: nav back → `van-de` / incident-list · title **Nhận diện mặt đường** · section **Ảnh hiện trường** · PhotoRow + camera · 4 rows (Loc · Acc · Phân loại · Mức+badge) · primary **Gắn sự cố** · secondary **Bỏ qua** · toast. Tab shell **`van-de` / incident** active · `tabs: none` · `filter: none` · `toolbar: none` · `export: none` trên surface.
2. PhotoRow still: `openCapture('vision')` · `#i-camera` · filled preview · **không** continuous finder. Permission deny → toast/in-app · **không** crash · **cấm** fake detection.
3. Loc / Acc: demo SSOT **QL.1 · Km 1556+050** · **±4 m** (proto only). Live = device GPS + optional `GET patrol/sessions` Route/Km · **cấm** demoLoc seed live · accuracy **luôn** device.
4. GPS gate (**GAP-MOB-CHT-GPS-01**): **chỉ** POST detect khi đã chốt GPS và `AccuracyM ≤ 30`. Thiếu / **> 30 m** → toastGpsBlock · Pattern B banner · **không** gửi detect · **cấm** fake lat/lng. Deny → modal `DES-MOB-GPS-DENY` · chặn detect + Gắn.
5. Detection rows sau `POST ai-vision/detect`:

   | Row | Demo SSOT | Ship |
   |-----|-----------|------|
   | Vị trí đã chốt | QL.1 · Km 1556+050 | GPS + optional Route/Km |
   | Sai số định vị | ±4 m | device `AccuracyM` |
   | Phân loại | Nứt dọc | bind `DefectClass` |
   | Mức | Cao (badge orange) | bind `Severity` · badge map |

6. Primary **Gắn sự cố** → `POST incident/incidents` + `DetectionId` · toast **Đã gắn sự cố** · back list · **chặn** nếu thiếu detect / GPS / deny · **cấm** invent SC/class.
7. Secondary **Bỏ qua** → dismiss local · `go('van-de')` / incident-list · **không** API · dual Android bắt buộc.
8. Offline / POST fail → queue · reuse `patrol-offline` · toast · **cấm** fake 200 / fake class (`GAP-MOB-REAL-01` §E).
9. Entry (reuse, **cấm** reimplement list/hub): banner `#i-camera` → push owner · AI hub chip → same route (`shared_action`).
10. Kit: `LinmTopBar` · SectionLabel · PhotoRow · `LinmListRow` · Badge · `LinmPrimaryButton` · `LinmSecondaryButton` · `LinmToast` · GPS deny reuse. **Cấm** invent kit mới (`GAP-MOB-ACT-05`).
11. App chỉ `{BffPrefix}` · token Keychain / Encrypted · **cấm** biết RMMS `:5101`.
12. Dev (sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · Android `assembleDebug` · Bff `dotnet build` — **cấm** `yarn start:std`.
13. QA (sau): Maestro slug `chup-hien-truong` · live sim + emulator · store `qa/store/chup-hien-truong` · **cấm** `yarn e2e-qa` web.
14. BE: **không** invent path — reuse uploads · detect · detections · sessions · incidents. Step 4b **Pending SA** · **cấm** PO chạy migration. Peer `vis-capture` share domain only.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/chup-hien-truong.md` | owner · VIS capture |
| CTX-02 | `docs/context/features/vis-capture.md` | peer wire · **không** overwrite |
| CTX-03 | `docs/context/features/web-rmms-vis-capture.md` | web SSOT VisCapturePage |
| CTX-04 | `docs/context/features/van-de.md` / incident-list | entry banner · back |
| CTX-05 | `docs/context/features/patrol-offline.md` | reuse queue |
| CTX-06 | `docs/context/features/camera-tuan.md` · `anh-vi-tri.md` · `phan-anh.md` | sibling OUT |
| DEM | **N/A** packet · zone peer/web `#sc-vis-capture` | Design dual next |
| DEM-D | `specs/chup-hien-truong/ui/prototype/{ios,android}/index.html` | Design tạo · reviewUrl |
| MAP | `docs/html-to-native-map.md` | TopBar / ListRow / Buttons / Toast |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/chup-hien-truong-control-hint.md` | controlHint · GAP-MOB-CHT-* |
| DA-02 | `specs/_data-analy/chup-hien-truong-bff-endpoints.md` | BFF table |
| DA-03 | `specs/_data-analy/chup-hien-truong-action-tree.md` | 1 action · share/reuse |
| DA-04 | `specs/_data-analy/chup-hien-truong-real-data.md` | §A–§F bind |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` | sheet `chup-hien-truong` |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | `mobile-bff/api/v1` |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | AiVision · Incident · Patrol · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | map Design |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + CTX (hash skip).

## 5. controlHint (PO chốt)

Nguồn DA-01 `#sc-vis-capture`. UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| navBack | Vấn đề | BackButton | * | `LinmTopBar` `#i-chevron-left` | `go('van-de')` / incident-list |
| title | Nhận diện mặt đường | TopBar title | * | `LinmTopBar` | fixed 17 |
| sectionPhoto | Ảnh hiện trường | SectionLabel | * | | **13** · dual Android bắt buộc |
| photos | (slots) | PhotoRow | * | `#i-camera` | `openCapture('vision')` |
| rowLoc | Vị trí đã chốt / QL.… · Km … | ListRow readonly | * | `LinmListRow` | GPS + optional session |
| rowAcc | Sai số định vị / ±{n} m | ListRow readonly | * | `LinmListRow` | AccuracyM |
| rowClass | Phân loại / {DefectClass} | ListRow readonly | * | `LinmListRow` | detect |
| rowSev | Mức / {Severity} | ListRow + Badge | * | `LinmListRow` | Severity map |
| btnAttach | Gắn sự cố | PrimaryButton | * | `LinmPrimaryButton` | POST incident |
| btnSkip | Bỏ qua | SecondaryButton | * | `LinmSecondaryButton` | dismiss |
| validationBanner | (lỗi client) | Banner | * | Pattern B | GPS/photo/acc |
| toastOk | Đã gắn sự cố | Toast | * | `LinmToast` | sau attach |
| toastGpsBlock | (thiếu GPS / > 30 m) | Toast | * | `LinmToast` | chặn detect |
| gpsDeny | (reuse) | Modal | * | `DES-MOB-GPS-DENY` | deny |
| bannerVis | Nhận diện mặt đường · Chụp + định vị → gắn sự cố | BannerButton | * | `.vn-banner` `#i-camera` | entry parent · **không** control riêng slug |

### Severity display map

| Severity | Badge |
|----------|-------|
| Cao | orange |
| Nghiêm trọng | red |
| Trung bình / Thấp | muted / green |

## 6. Screens / zones

| Screen | Zone ids | Notes |
|--------|----------|-------|
| `#sc-vis-capture` | sectionPhoto · photos · rowLoc · rowAcc · rowClass · rowSev · btnAttach · btnSkip · validationBanner · toast* · gpsDeny | owner · packKind sheet · surface screen |
| Entry (parent) | bannerVis `#i-camera` | `van-de` / incident-list · AI hub chip |
| Dual proto | Design next | `ui/prototype/{ios,android}/index.html` · reviewUrl · **GAP-MOB-CHT-DUAL-01** |

## 7. Action tree (1 action = 1 feature)

```
van-de / incident-list
├── chup-hien-truong     ← owner THIS · DES-MOB-VIS-CAPTURE
│   ├── PhotoRow/camera · GPS · detect · Gắn · Bỏ qua  ← cùng slug · cấm enqueue
│   └── patrol-offline   ← reuse · không enqueue
├── vis-capture          ← peer keep · không overwrite
└── camera-tuan / anh-vi-tri / phan-anh  ← OUT · không gộp
```

Enqueue sibling: **none**. Share: AI hub chip = `shared_action` owner.

## 8. Device AC (native)

| ID | AC | Pass |
|----|-----|------|
| AC-NAV | Open từ banner `#i-camera` → title «Nhận diện mặt đường» · back → list | dual |
| AC-PHOTO | PhotoRow capture still · preview · deny camera không crash | dual |
| AC-GPS | Fix Loc/Acc · deny → `DES-MOB-GPS-DENY` | dual |
| AC-GATE | Acc > 30 m hoặc thiếu GPS → **không** POST detect · toastGpsBlock | dual |
| AC-DET | Sau detect: DefectClass + Severity badge · **cấm** fake class | dual |
| AC-ATT | Gắn → POST incident + DetectionId · toast «Đã gắn sự cố» · back | dual |
| AC-SKIP | Bỏ qua → list · no API | dual |
| AC-OFF | Fail net → toast · queue patrol-offline · **cấm** fake 200 | dual |
| AC-KIT | Chỉ kit map · Pattern B banner · **cấm** system alert | dual |
| AC-BFF | Chỉ `mobile-bff/api/v1` paths cite DA-02 · **cấm** invent / ERP.* | dual |

## 9. API bind (ids — SA/Dev map DTO)

| UI | API | Notes |
|----|-----|-------|
| photos | `POST ai-vision/uploads/init` · PUT object · complete (optional) | media / ImageBase64 |
| rowLoc / Acc | device GPS + `GET patrol/sessions` | HasGps · AccuracyM · Route/Km |
| rowClass / Sev | `POST ai-vision/detect` · `GET ai-vision/detections/{id}` | DefectClass · Severity |
| btnAttach | `POST incident/incidents` | CreateIncidentRequest + DetectionId |
| btnSkip | local | dismiss |

**OUT:** invent `chup-hien-truong` path · detect-assets · edge-sync · files photo-geo · ERP.* · export.

## 10. Gaps → Design / SA / Dev

| GAP | Owner | Note |
|-----|-------|------|
| GAP-MOB-CHT-DUAL-01 | Design | Dual proto iOS/Android + reviewUrl |
| GAP-MOB-CHT-WIRE-01 | SA/Dev | Same BFF paths · **cấm** invent |
| GAP-MOB-CHT-GPS-01 | Dev | Acc ≤ 30 gate + deny modal |
| Step 4b detect harden | SA | Pending Signed — **cấm** PO/migration |

## 11. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `ui/prototype/{ios,android}/index.html` |
| reviewUrl | **required** trước Approve |
| control map | §5 + DA-01 · zone `#sc-vis-capture` |
| autoApprove | ON |
| compact | `handoff/po-compact.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | `2026-11-20T02:45:00.000Z` |
| versionGate | rechecked |
| priorHash | sha256:chup-hien-truong-control-hint-20261120 |
| taskId | `task_b2f1d668` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
