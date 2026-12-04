# html-to-native-map — chup-hien-truong

**Sources:** dual `#sc-vis-capture` · DA controlHint · PO inventory · peer `vis-capture` chrome  
**Cấm** WebView bọc HTML · invent `chup-hien-truong*` API · ERP.* · overwrite peer `vis-capture`

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| DES-MOB-VIS-CAPTURE | Header | `.nav-bar` / `.top-bar` `#title` · `.nav-title` | `LinmTopBar` | same | title 17 / ~20 |
| DES-MOB-VIS-CAPTURE | Back | `#navBack` + `#i-chevron-left` · text «Vấn đề» (iOS) | leading | `icon-btn` chevron only | `go('van-de')` |
| validationBanner | Banner | `#validationBanner` Pattern B | Banner | same | GPS/photo/acc |
| SectionPhoto | Label | `#sectionPhoto` «Ảnh hiện trường» | SectionLabel 13 | same | dual Android **bắt buộc** |
| PhotoRow | Slots | `#photos` · `.photo-slot` · `#i-camera` | PhotoRow | same | still · `openCapture('vision')` |
| Detect card | Group | `.card-group` | inset grouped | `Card` + column | |
| rowLoc | List | `#rowLoc` · row-sub/title | `LinmListRow` | same | label 13 · value ≥16 |
| rowAcc | List | `#rowAcc` | `LinmListRow` | same | AccuracyM |
| rowClass | List | `#rowClass` | `LinmListRow` | same | DefectClass |
| rowSev | List + badge | `#rowSev` + `.badge.orange` | `LinmListRow` + Badge | same | Severity map |
| Attach | CTA | `#btnAttach` | `LinmPrimaryButton` | same | POST `incident/incidents` |
| Skip | CTA | `#btnSkip` | `LinmSecondaryButton` | same | local · dual **bắt buộc** |
| Toast OK / GPS | Banner | `#toast` | `LinmToast` | same | **cấm** alert |
| DES-MOB-GPS-DENY | Modal | `#gpsDeny` | feature overlay | Material dialog card | chặn detect + Attach |
| Deny primary | Button | Mở Cài đặt | `LinmPrimaryButton` | same | open Settings |
| Deny secondary | Button | Để sau | `LinmSecondaryButton` | same | dismiss |
| Shell Tab 5 | Chrome | `.tabbar` / `.nav` · `data-tab=incident` | `LinmTabBar` | NavigationBar | **giữ** · không invent |
| Entry banner | — | `.vn-banner` `#i-camera` trên van-de / incident-list | reuse | reuse | **không** reimplement trên pack |

## CSS token (ý nghĩa — không clone px)

| CSS demo | Native |
|----------|--------|
| `--blue` / `#0C84C0` | brand primary tint |
| `--orange` / `#FF9500` | badge Cao · Pattern B |
| `--surface` `#F2F2F7` | page background |
| `.section-label` 13 / `.row-sub` 13 / `.row-title` 16 | Dynamic Type / M3 scale |
| `.photo-slot` 88×88 | PhotoRow cell |
| padding 8–16 rhythm | HIG 8pt · M3 4dp grid |

## JS hành vi → native

| Demo JS | Native |
|---------|--------|
| `openCapture('vision')` | still camera → PhotoRow filled → POST detect nếu GPS OK + ≤ 30 m |
| `onAttach` → toast «Đã gắn sự cố» | UseCase CreateIncident + DetectionId → `LinmToast` → pop list |
| `onSkip` → back list | pop `NavigationStack` / `NavController` · **không** API |
| `?deny=1` modal | CoreLocation / Fused deny → `#gpsDeny` · disable Attach |
| `?acc=35` toastGpsBlock + banner | AccuracyM > 30 → toast + Pattern B · **không** POST detect |
| `goBack` | pop → van-de / incident-list |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Optional media | `POST ai-vision/uploads/init` · PUT · complete |
| Detect | `POST ai-vision/detect` · bind live `DefectClass`/`Severity` |
| Prefill Loc | optional `GET patrol/sessions` |
| Attach | `POST incident/incidents` |
| GPS / camera / Skip | device · local |

**Cấm** invent `api/v1/chup-hien-truong*` · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| generatedAt | 2026-11-20T02:50:00.000Z |
| contentHash | sha256:chup-hien-truong-control-hint-20261120 |
| taskId | `task_46222f60` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
