# UX analy — chup-hien-truong

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · PO · DA controlHint + real-data  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước Dev  
**Slash:** `/mobile-ui-ux-analy` · `task_46222f60` · `2026-11-20T02:50:00.000Z`  
**Brand tokens:** Primary `#0C84C0` · deep `#086A9A` · success `#34C759` · orange `#FF9500` · surface `#F2F2F7` · label `#1C1C1E` · muted `#8E8E93`  
**Hash skip:** DA contentHash `sha256:chup-hien-truong-control-hint-20261120` · real-data `sha256:chup-hien-truong-real-data-20261120` · **cấm** re-scan DemoRoot (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

```
Login → Tab Vấn đề (shell Tab 5 · index incident)
  → List van-de / #sc-incident-list
       → banner «Nhận diện mặt đường» #i-camera → push #sc-vis-capture (owner slug chup-hien-truong)
  → (reuse) AI hub / chip → cùng route (shared_action · không enqueue)
  → #sc-vis-capture DES-MOB-VIS-CAPTURE
       → PhotoRow still · GPS chốt · gate AccuracyM ≤ 30
       → POST detect → rows Class / Sev
       → Gắn sự cố POST incident | Bỏ qua local
       → GPS deny → DES-MOB-GPS-DENY · Pattern B validationBanner
  → back → van-de / incident-list
```

`tabs: none` trên surface · **cấm** invent segment (`GAP-TAB-01`). Tab shell **`incident`** active. Peer `vis-capture` keep wire · **không** overwrite.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-VIS-CAPTURE / `#sc-vis-capture` | Nhận diện mặt đường | nav back «Vấn đề» + chevron · title 17 · Tab 5 incident | icon-btn chevron · TopAppBar title · Nav 5 incident | Gắn sự cố / Bỏ qua |
| DES-MOB-GPS-DENY / `#gpsDeny` | Định vị bị tắt | in-app modal | Material dialog card | Mở Cài đặt / Để sau |

**Cấm** bottom-sheet / `#sheet-*` · **cấm** gộp camera-tuan / anh-vi-tri / phan-anh / cam-patrol.

## 3. Zone

### DES-MOB-VIS-CAPTURE

| Zone | Demo (user thấy) | Map row (html-to-native-map) | SwiftUI | Compose |
|------|------------------|------------------------------|---------|---------|
| Header | Vấn đề · Nhận diện mặt đường | A `.nav-bar` / `.top-bar` `#title` | `LinmTopBar` | same |
| Banner | Pattern B validation | A `#validationBanner` | Banner | same |
| Section | Ảnh hiện trường | A `#sectionPhoto` | SectionLabel 13 | same · **parity** |
| PhotoRow | filled Ảnh + camera slot | A `#photos` | PhotoRow still | same |
| Row Loc | Vị trí đã chốt / QL.1 · Km 1556+050 | A `#rowLoc` | `LinmListRow` | live GPS/session · **cấm** fake |
| Row Acc | Sai số định vị / ±4 m | A `#rowAcc` | `LinmListRow` | same |
| Row Class | Phân loại / Nứt dọc | A `#rowClass` | `LinmListRow` | same |
| Row Sev | Mức / Cao + badge | A `#rowSev` + `.badge` | `LinmListRow` + Badge | same |
| Primary | Gắn sự cố | A `#btnAttach` | `LinmPrimaryButton` | same |
| Secondary | Bỏ qua | A `#btnSkip` | `LinmSecondaryButton` | same · **parity** |
| Toast | Đã gắn sự cố / GPS block | D toast | `LinmToast` | same |
| Tab | incident active | A `.tabbar` / `.nav` | `LinmTabBar` | NavigationBar |

**States:** default (demo filled + detect) · empty photo · loading detect · detect error toast · GPS gate toast (`?acc=35`) + Pattern B · GPS deny modal (`?deny=1`) · camera deny toast · offline queue · Skip = dismiss không confirm bắt buộc

### DES-MOB-GPS-DENY

| Zone | Demo | Map row | SwiftUI | Compose |
|------|------|---------|---------|---------|
| Title | Định vị bị tắt | `h3` 17 | Text 17 semibold | same |
| Body | Cần vị trí… RMMS. | `p` 13 | Text 13 | same |
| Primary | Mở Cài đặt | `.btn-primary` | `LinmPrimaryButton` | same |
| Secondary | Để sau | `.btn-secondary` | `LinmSecondaryButton` | same |

**Cấm** `UIAlertController` / `AlertDialog` hệ thống.

## 4. Copy SSOT

Nhãn lấy đúng HTML dual + DA/PO — **cấm** invent / lệch iOS↔Android (trừ back chrome: iOS có chữ «Vấn đề»).

| Key | Copy |
|-----|------|
| Title | Nhận diện mặt đường |
| Section | Ảnh hiện trường |
| Loc / Acc / Class / Sev | Vị trí đã chốt · Sai số định vị · Phân loại · Mức |
| Demo values | QL.1 · Km 1556+050 · ±4 m · Nứt dọc · Cao |
| CTA | Gắn sự cố · Bỏ qua |
| Toast OK | Đã gắn sự cố |
| Toast GPS | Sai số định vị quá lớn · cần ≤ 30 m trước khi nhận diện |

**Cấm trên máy:** watermark «bản Gói N» · device label · «Có mạng» · tên thuật toán · fake lat/lng.

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | CTA · tab selected · tint |
| Orange | `#FF9500` | badge Cao · Pattern B tint |
| Surface | `#F2F2F7` | nền |
| Card | `#FFFFFF` | rows · modal |
| Label / muted | `#1C1C1E` / `#8E8E93` | title / row-sub / section |

**Cấm** skin đỏ Ministry / CCCD (`GAP-MOB-BRAND-01`).

## 6. Signal

Không pill mạng trên pack này. Loc = OS permission path only · **cấm** tap-cycle proto · **cấm** «Có mạng». GPS gate = AccuracyM ≤ 30 trước detect (`GAP-MOB-CHT-GPS-01`).

## 7. Pictogram

| id | Motif | Native |
|----|-------|--------|
| `#i-camera` | body + lens | SF `camera` / Material `PhotoCamera` |
| `#i-chevron-left` | chevron | SF / ArrowBack |
| Tab 5 icons | home · mappin · warning · wrench · person | kit SSOT |

**Cấm** invent `#i-*` · dual `d=` parity.

## 8. Dual parity

| Check | iOS | Android | Status |
|-------|-----|---------|--------|
| Title / section / 4 rows / CTAs | yes | yes | **PASS** |
| Skip button | yes | yes | **PASS** |
| Pattern B banner | yes | yes | **PASS** |
| GPS deny + gate query | yes | yes | **PASS** |
| Icon `#i-camera` motif | same | same | **PASS** |
| GAP-MOB-CHT-DUAL-01 | reviewUrl dual | reviewUrl dual | **CLOSED** |

## 9. DoR → Dev

| Item | Status |
|------|--------|
| design.md confirmed | **PASS** |
| dual prototype + reviewUrl | **PASS** |
| html-to-native-map | **PASS** |
| kit_missing | **none** |
| BFF invent | **cấm** · cite AiVision/Incident/Patrol |
| e2e this role | **SKIP** · queued QA |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | `2026-11-20T02:50:00.000Z` |
| contentHash | sha256:chup-hien-truong-control-hint-20261120 |
| taskId | `task_46222f60` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
