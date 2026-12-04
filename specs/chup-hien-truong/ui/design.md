# Design — chup-hien-truong

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| title | [Mobile] Chụp hiện trường (Nhận diện mặt đường) |
| role | `/agent-design-mobile` |
| status | **confirmed** (autoApprove=ON) |
| packKind | **`sheet`** (BY-URL · surface full `#sc-vis-capture` · **cấm** bottom-sheet chrome / `#sheet-*`) |
| changeScope | `new_page` · native owner slug · **≠** overwrite peer `vis-capture` |
| taskId | `task_46222f60` |
| priorPo | `po/requirement.md` **confirmed** · compact `handoff/po-compact.md` |
| priorDa | `_data-analy/chup-hien-truong-control-hint.md` + `chup-hien-truong-real-data.md` **confirmed** · hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| contentHash | `sha256:chup-hien-truong-control-hint-20261120` |
| realDataHash | `sha256:chup-hien-truong-real-data-20261120` |
| updatedAt | `2026-11-20T02:50:00.000Z` |

## reviewUrl (dual — REQUIRED · đóng GAP-MOB-CHT-DUAL-01)

| Platform | Path | reviewUrl |
|----------|------|-----------|
| iOS | `ui/prototype/ios/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html` |
| iOS GPS deny | same + `?deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html?deny=1` |
| iOS GPS gate | same + `?acc=35` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html?acc=35` |
| Android | `ui/prototype/android/index.html` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html` |
| Android GPS deny | same + `?deny=1` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html?deny=1` |
| Android GPS gate | same + `?acc=35` | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html?acc=35` |

**Cấm** `mfeStdUrl` / `yarn start:std` / port 9301.

## Frame / chrome

| | iOS | Android |
|--|-----|---------|
| Frame | 390×844 | 412×915 |
| Back | `#i-chevron-left` + label **Vấn đề** | icon-btn chevron only (parity OK) |
| Title | inline **Nhận diện mặt đường** 17 | TopAppBar **Nhận diện mặt đường** ~20 |
| Shell | Tab 5 · tab **`incident`** (Vấn đề) active | NavigationBar 5 · cùng index |
| pack tabs | **none** — **cấm** invent segment (`GAP-TAB-01`) | same |
| Surface | **full screen** `#sc-vis-capture` — packKind sheet → screen · **cấm** bottom-sheet | same · section «Ảnh hiện trường» + «Bỏ qua» |

## DES table

| DES | Zone | iOS | Android | Notes |
|-----|------|-----|---------|-------|
| `DES-MOB-VIS-CAPTURE` | Screen owner `#sc-vis-capture` | push từ `van-de` / incident-list banner `#i-camera` | same | `data-feature=chup-hien-truong` · `data-tab=incident` |
| SectionLabel | **Ảnh hiện trường** `#sectionPhoto` | 13 uppercase | same · **bắt buộc** | dual parity |
| PhotoRow | `#photos` + `#i-camera` | still capture | same | `openCapture('vision')` · **không** continuous finder |
| `LinmListRow` Loc | `#rowLoc` Vị trí đã chốt | label 13 / value ≥16 | same | GPS + optional session · **cấm** fake lat/lng |
| `LinmListRow` Acc | `#rowAcc` Sai số định vị | same | same | AccuracyM · gate ≤ 30 |
| `LinmListRow` Class | `#rowClass` Phân loại | same | same | detect DTO |
| `LinmListRow` + Badge Sev | `#rowSev` Mức | badge orange = Cao | same | severity map |
| Attach | `#btnAttach` Gắn sự cố | `LinmPrimaryButton` | same | POST incident · toast |
| Skip | `#btnSkip` Bỏ qua | `LinmSecondaryButton` | same · **bắt buộc** | local dismiss → van-de |
| Pattern B | `#validationBanner` | Banner 13 | same | GPS/photo/acc client |
| Toast OK | Đã gắn sự cố | `LinmToast` | same | **cấm** system alert |
| Toast GPS block | Sai số… ≤ 30 m | `LinmToast` | same | chặn detect |
| `DES-MOB-GPS-DENY` | `#gpsDeny` | in-app modal | Material dialog card | deny · **chặn** detect + Gắn |

## SF ↔ Material icon

| `#i-*` | Motif (SSOT mobile-p1) | SF Symbol | Material |
|--------|------------------------|-----------|----------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | `chevron.left` | `ArrowBack` |
| `#i-camera` | body + lens r=3.5 | `camera` | `PhotoCamera` |
| `#i-warning` | triangle | `exclamationmark.triangle` | `Warning` |
| `#i-home` | house path | `house` | `Home` |
| `#i-mappin` | pin + circle r=2.2 | kit / `mappin` | `Place` |
| `#i-wrench` | wrench path | `wrench` | `Build` |
| `#i-person` | person | `person` | `Person` |

**Cấm** invent `#i-*` · **cấm** lệch `d=` dual (`GAP-MOB-ICON-*`).

## Copy VN (SSOT — parity dual)

| Key | Copy |
|-----|------|
| Title | **Nhận diện mặt đường** |
| Back (iOS) | **Vấn đề** |
| Section | **Ảnh hiện trường** |
| Photo filled | **Ảnh** |
| Row Loc | **Vị trí đã chốt** / **QL.1 · Km 1556+050** (demo SSOT) |
| Row Acc | **Sai số định vị** / **±4 m** (demo) |
| Row Class | **Phân loại** / **Nứt dọc** |
| Row Sev | **Mức** / **Cao** + badge **Cao** |
| Primary | **Gắn sự cố** |
| Secondary | **Bỏ qua** |
| Toast OK | **Đã gắn sự cố** |
| Toast GPS block | **Sai số định vị quá lớn · cần ≤ 30 m trước khi nhận diện** |
| Modal title | **Định vị bị tắt** |
| Modal body | **Cần vị trí để chấm công / chấm điểm tuần. Mở Cài đặt → Quyền vị trí cho RMMS.** |
| Modal primary | **Mở Cài đặt** |
| Modal secondary | **Để sau** |
| Tabs | Trang Chủ · Tuần đường · Vấn đề · Công việc · Tôi |

**Cấm ship:** watermark Gói · device label · «Có mạng» · tên thuật toán · fake lat/lng · continuous finder · overwrite peer `vis-capture`.

### Severity display map

| Severity | Badge |
|----------|-------|
| Cao | orange |
| Nghiêm trọng | red |
| Trung bình / Thấp | muted / green |

## Kit map

| Demo | Kit iOS+Android | Notes |
|------|-----------------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | leading chevron |
| `.section-label` | SectionLabel | 13 · dual Android **bắt buộc** |
| `.photo-row` / `.photo-slot` | PhotoRow | still · `#i-camera` |
| `.row` card-group | `LinmListRow` | Loc · Acc · Class · Sev |
| `.badge` | Badge | Severity color map |
| `.btn-primary` | `LinmPrimaryButton` | Gắn sự cố |
| `.btn-secondary` | `LinmSecondaryButton` | Bỏ qua |
| `#validationBanner` | Banner Pattern B | GPS/photo/acc |
| toast | `LinmToast` | OK / GPS block |
| `#gpsDeny` | feature modal `DES-MOB-GPS-DENY` | **cấm** `UIAlert` / `AlertDialog` |
| Tab 5 | `LinmTabBar` / NavigationBar | giữ shell · incident active |

### kit_missing_confirm

**none** — TopBar / ListRow / Primary / Secondary / Toast / PhotoRow / Badge / GPS deny / Banner **đã có** · reuse peer `vis-capture` wire.

## controlHint ↔ DES

Khớp DA controlHint + PO inventory — UNCLEAR=**none**. Attach = POST create + DetectionId · Skip = dismiss local · detect chỉ khi GPS chốt + AccuracyM ≤ 30 · Pattern B banner · **cấm** invent `chup-hien-truong*` API · **cấm** ERP.*.

## BFF (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Optional upload | `POST ai-vision/uploads/init` · PUT object · complete |
| Detect | `POST ai-vision/detect` · gate AccuracyM ≤ 30 · bind `DefectClass` / `Severity` |
| Prefill Loc | optional `GET patrol/sessions` |
| Attach | `POST incident/incidents` + `DetectionId` |
| GPS / camera / Skip | device · local |

**Cấm** invent `api/v1/chup-hien-truong*` · ERP.* · `mfeStdUrl`.

## Out of pack

| Item | Owner |
|------|-------|
| peer `vis-capture` wire keep | **không** overwrite |
| `camera-tuan` / `anh-vi-tri` / `phan-anh` / `cam-patrol` | sibling · **cấm** gộp |
| Score % row · on-device vision | **cấm** P1 |
| Bottom-sheet chrome | **cấm** (surface = full screen) |

## Gates

| Gate | Result |
|------|--------|
| Dual proto + reviewUrl | **PASS** · GAP-MOB-CHT-DUAL-01 closed |
| Hash skip / no re-scan | **PASS** · GAP-DES-DEMO-RESCAN-01 |
| controlHint inventory | **PASS** · zone ids khớp |
| autoApprove | **ON** → `design_confirm` |
| e2e / start:std | **SKIP** · queued QA |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | `2026-11-20T02:50:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:chup-hien-truong-control-hint-20261120 |
| taskId | `task_46222f60` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
