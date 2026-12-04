# Control hint — chup-hien-truong (sheet · `/chup-hien-truong`)

| | |
|---|---|
| feature | `chup-hien-truong` |
| title | [Mobile] Chụp hiện trường (Nhận diện mặt đường) |
| kind | `sheet` |
| packKind đề xuất | `sheet` (BY-URL · STATUS · VisCapture surface full · **cấm** typed Kind A–G / Excel) |
| changeScope | `new_page` (native greenfield · web `VisCapturePage` SSOT · BY-URL sheet · **≠** overwrite peer `vis-capture`) |
| status | **confirmed** |
| taskId | `task_97dad7e8` |
| autoApprove | `ON` |
| demo | **N/A** · zone web/peer `#sc-vis-capture` · `DES-MOB-VIS-CAPTURE` · Design dual pending |
| ctx | `docs/context/features/chup-hien-truong.md` · peers `vis-capture.md` · `web-rmms-vis-capture.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsVisCapture/VisCapturePage.tsx` |
| webRoute | `/chup-hien-truong` · product `/incident/vis` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `chup-hien-truong` sheet |
| urlMap | `URL-MAP.md` · `VisCapturePage` · detect · uploads · incidents · sessions |
| agent | `agent-data-analy-mobile` · mode `feature_context` |
| at | `2026-11-20T02:28:17.000Z` |
| thisAction | **Chụp hiện trường / VIS** only · PhotoRow · GPS gate · detect · Gắn/Bỏ qua · **không** finder tuần · **không** photo-geo gim |
| parent | `van-de` / `incident-list` · banner `#i-camera` |
| peer | `vis-capture` · `web-rmms-vis-capture` · `camera-tuan` · `anh-vi-tri` — **không** overwrite |

**Cấm:** invent `api/v1/chup-hien-truong*` · ERP.* · Domains/Master · mfeStdUrl · fake lat/lng · class giả khi fail · Excel/export toolbar · nhận diện on-device · gộp `camera-tuan` / `cam-patrol` / `anh-vi-tri` / `phan-anh` · Step 4b / MIG ở role này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`chup-hien-truong-bff-endpoints.md`](chup-hien-truong-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`chup-hien-truong-real-data.md`](chup-hien-truong-real-data.md) | 6b bind §A–§F |
| [`chup-hien-truong-action-tree.md`](chup-hien-truong-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet→screen | `#sc-vis-capture` · `DES-MOB-VIS-CAPTURE` | packKind=`sheet` · surface full |
| — | In-page tabs | `tabs: none` | Shell tab `van-de` / incident active |
| — | Filter bar | `filter: none` | |
| — | Toolbar | `toolbar: none` | title + back |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + VisCapturePage) | Surface |
|----|---------|-------------------------------|---------|
| GAP-MOB-CHT-NAV-01 | Web `/chup-hien-truong` · peer `vis-capture` native | Native owner slug `chup-hien-truong` · reuse `#sc-vis-capture` | sheet→screen |
| GAP-MOB-CHT-SCR-01 | Web VisCapture chrome | Full «Nhận diện mặt đường» · PhotoRow · 4 rows · Gắn/Bỏ qua | screen |
| GAP-MOB-CHT-PHOTO-01 | PhotoRow web | Camera + optional uploads · `openCapture('vision')` | PhotoRow |
| GAP-MOB-CHT-GPS-01 | Acc gate web Pattern B | Device GPS · ≤ 30 m trước detect · deny modal | rows |
| GAP-MOB-CHT-DET-01 | POST detect live | Same · DefectClass · Severity · **cấm** invent | card |
| GAP-MOB-CHT-ATTACH-01 | Gắn sự cố | POST `incident/incidents` + DetectionId · toast | CTA |
| GAP-MOB-CHT-SKIP-01 | Bỏ qua | Secondary dismiss → `van-de` | CTA |
| GAP-MOB-CHT-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| GAP-MOB-CHT-WIRE-01 | URL-MAP wire | Same BFF paths · **cấm** invent | BFF |

**Không** đổi (OUT): `camera-tuan` finder · `anh-vi-tri` gim · `phan-anh` form · `cam-view` · web catalog AiVision · Twin/ONNX local.

**Reuse:** domain AiVision · Incident · Patrol · `DetectAiVisionRequest` · `AiVisionDetectionDto` · `CreateIncidentRequest` · peer `vis-capture` wire · `DES-MOB-GPS-DENY`.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **yes** | Chốt · accuracy · deny → `DES-MOB-GPS-DENY` · gate **> 30 m** chặn detect · **cấm** fake |
| Camera | **yes** | Still PhotoRow · **không** continuous finder |
| Offline | yes | Detect/attach fail → `patrol-offline` · **cấm** fake SC |
| Map | n/a | Loc = GPS + Route/Km label |
| Biometric | n/a | |
| Push | n/a | |
| JWT | **yes** | mọi BFF call |

## § Demo dual

Cùng title «Nhận diện mặt đường» · PhotoRow `#i-camera` · rows Loc / Acc / Phân loại / Mức · primary «Gắn sự cố» · secondary «Bỏ qua» · toast «Đã gắn sự cố».  
Demo packet **N/A** → Design tạo `specs/chup-hien-truong/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve.  
**Cấm** invent icon — reuse `#i-camera`.

## controlHint — `#sc-vis-capture` (`DES-MOB-VIS-CAPTURE`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | Vấn đề | BackButton | 16 | `LinmTopBar` `#i-chevron-left` | `go('van-de')` / incident-list |
| title | Nhận diện mặt đường | TopBar title | 17 | `LinmTopBar` | fixed |
| sectionPhoto | Ảnh hiện trường | SectionLabel | **13** | | dual parity |
| photos | (slots) | PhotoRow | — | `#i-camera` | `openCapture('vision')` |
| rowLoc | Vị trí đã chốt / QL.… · Km … | ListRow readonly | 13 / ≥16 | `LinmListRow` | GPS + optional session |
| rowAcc | Sai số định vị / ±{n} m | ListRow readonly | 13 / ≥16 | `LinmListRow` | AccuracyM |
| rowClass | Phân loại / {DefectClass} | ListRow readonly | 13 / ≥16 | `LinmListRow` | detect |
| rowSev | Mức / {Severity} | ListRow + Badge | 13 / ≥16 | `LinmListRow` | Severity map |
| btnAttach | Gắn sự cố | PrimaryButton | 16 | `LinmPrimaryButton` | POST incident |
| btnSkip | Bỏ qua | SecondaryButton | 16 | `LinmSecondaryButton` | dismiss |
| validationBanner | (lỗi client) | Banner | 13 | Pattern B | GPS/photo/acc |
| toastOk | Đã gắn sự cố | Toast | 13–16 | `LinmToast` | sau attach |
| toastGpsBlock | (thiếu GPS / > 30 m) | Toast | 13–16 | `LinmToast` | chặn detect |
| gpsDeny | (reuse) | Modal | 17/13 | `DES-MOB-GPS-DENY` | deny |

### Entry (parent — không control riêng slug)

| Field | VN | controlHint | Kit | Notes |
|-------|----|-------------|-----|-------|
| bannerVis | Nhận diện mặt đường · Chụp + định vị → gắn sự cố | BannerButton | `.vn-banner` `#i-camera` | `van-de` · `go('chup-hien-truong')` |

### Severity display map

| Severity | Badge |
|----------|-------|
| Cao | orange |
| Nghiêm trọng | red |
| Trung bình / Thấp | muted / green |

## UNCLEAR

**none** — CTX written · URL-MAP + vis-capture + web VisCapture SSOT · dual = Design GAP · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| packKind | **sheet** |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `chup-hien-truong-real-data.md` |
| bff | **PASS** · `chup-hien-truong-bff-endpoints.md` |
| action-tree | **PASS** · `chup-hien-truong-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · **new_page** → requirement + Design prototype+reviewUrl |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | Same wire vis-capture · slug BY-URL `chup-hien-truong` · **cấm** invent API |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | `2026-11-20T02:28:17.000Z` |
| versionGate | rechecked |
| contentHash | sha256:chup-hien-truong-control-hint-20261120 |
| ctxHash | sha256:chup-hien-truong-ctx-20261120 |
| taskId | `task_97dad7e8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
