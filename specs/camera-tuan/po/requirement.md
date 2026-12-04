# PO requirement — camera-tuan

| | |
|---|---|
| feature | `camera-tuan` |
| title | Camera tuần đường |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | mobile · dual iOS + Android |
| entry | `tuan-duong` / Field hub → `/camera-tuan` |
| demo | **N/A** · zone web `#sc-cam-patrol` |
| peer | `cam-patrol` — **không** overwrite · share API domain only |
| role | `/agent-po-mobile` |
| taskId | `task_a7e8bdbb` |
| prior | data_analy **confirmed** · hash skip · **cấm** re-scan demo |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e ở PO |
| writtenAt | `2026-11-20T01:30:00.000Z` |

## 1. Goal (1 action = 1 feature)

Trong ca Field **Đang tuần**, user mở **Camera tuần đường**: chọn model Sự cố/Biển báo → finder camera hoặc file + GPS Acc≤30 → AI detect / edge-sync → danh sách capture → **Xác nhận** (sheet tạo sự cố + `/files`) hoặc **Bỏ qua**.

**OUT:** `cam-view` · `camera-connect` HW · `phan-anh` CRUD · `chup-hien-truong` · invent `api/v1/camera-tuan` · ERP.* · mfeStdUrl · Excel/export · fake GPS / fake class / ship mock capture.

## 2. Screens / zones

| Screen | Zone ids | Purpose |
|--------|----------|---------|
| CP-01 Camera tuần | `sc-cam-patrol` · `mainCam` · `finder` · `cpVideo` · `cpModel` · `btnRun` · `cpMinScore` · capture list | Full sheet surface |
| Gates | `cpGuestGate` · `emptyNoSession` · `cpOpenSession` · `cpLoading` | Auth / session / load |
| Feedback | `validationBanner` · `offlineBanner` · toasts · leaveModal · gpsDeny | Pattern B · offline · GPS |
| Child | `formSheet` (`cam.sheet.*`) | Confirm → tạo sự cố |

**Chrome (cùng slug — không enqueue):** model segmented · run toggle · source camera/file · min-score local · stamp · detect · confirm/skip · banners · modals · toasts.

**filter / toolbar / export / tabs:** **none** (model ≠ tabs).

## 3. Action tree (owner)

```
tuan-duong / Field hub
└── camera-tuan          ← owner · this feature · sheet
    ├── session stamp    ← GET sessions + check-ins
    ├── finder / file / GPS
    ├── start/stop scan
    ├── detect / edge-sync
    ├── capture list
    ├── confirm → formSheet → POST incident + /files
    ├── skip
    ├── leave confirm
    └── offline queue
```

| feature | parent | action | kind | enqueue |
|---------|--------|--------|------|---------|
| `camera-tuan` | `tuan-duong` / Field | Camera tuần đường | sheet | **this** |
| peers `phan-anh` · `cam-view` · `chup-hien-truong` · `cam-patrol` | — | sibling / OUT / peer | — | **không** |

## 4. User stories + AC

### US-01 Entry + session gate
- **Given** guest → **Then** `cpGuestGate` + CTA login · **cấm** detect.
- **Given** auth + no `Đang tuần` self session → **Then** `emptyNoSession` + CTA mở ca → Field hub · **cấm** fake stamp.
- **Given** live session → **Then** stamp tuyến / loại ca / Km (check-ins) trên finder.

### US-02 Finder + GPS + source
- **Given** source Camera → continuous finder preview + stamps.
- **Given** source File → pick image/video → frame extract.
- **Given** GPS deny hoặc Acc>30 → banner/modal on action · **cấm** fake lat/lng · **cấm** POST detect với coords giả.
- **AC Device:** Camera permission deny → toast · không detect. GPS Acc≤30 required khi stamp “đã chốt”.

### US-03 Model + scan + detect
- Model: Sự cố (`btnModelIncident`) · Biển báo (`btnModelSign`).
- `btnRun` Bắt đầu / Dừng quét · `cpMinScore` local filter only · **cấm** badge % tin cậy giả khi ship.
- Detect: non-null ImageBase64 / edge evidence · `POST ai-vision/detect` (P1) và/hoặc `POST ai-vision/edge-sync` (P2).
- Fail capture/HTTP → toast · **cấm** fallback class giả (ổ gà demo).
- Success → append capture list (class/group/score từ DTO).

### US-04 Confirm / skip / sheet
- **Xác nhận** → `formSheet` · Pattern B: submit always-on · validate on click · `validationBanner`.
- POST `incident/incidents` + DetectionId · HasGps khi stamp chốt · evidence `/files`.
- Success toast SC-* · skip → dismiss + toast bỏ · **không** API.
- Leave dirty → leave confirm modal.

### US-05 Offline
- Offline banner · queue create khi mất sóng · **cấm** fake 200 / fake SC code.

## 5. Device AC (HARD)

| Factor | AC |
|--------|-----|
| Camera | Finder continuous + file · deny → toast · no null-frame POST |
| GPS | Acc ≤ 30 m · deny/poor → banner/modal · **cấm** fake |
| Offline | Banner + queue · **cấm** fake success |
| On-device AI | road/sign model + edge-sync parity (SA/Dev dual) |
| Auth token | Keychain / EncryptedSharedPreferences Bearer |
| Map / Biometric / Push | n/a |

## 6. API bind (Mobile.Bff · cấm invent)

Prefix `{BffBase}/mobile-bff/api/v1`

| UI | Method · Path |
|----|---------------|
| Stamp session | `GET patrol/sessions?status=Đang tuần&audience=self` |
| Stamp Km | `GET patrol/sessions/{id}/check-ins` |
| Server detect | `POST ai-vision/detect` |
| Edge hit | `POST ai-vision/edge-sync` |
| Detection detail (opt) | `GET ai-vision/detections/{id}` |
| Tạo sự cố | `POST incident/incidents` |
| Evidence | `/files` |

**OUT paths:** invent `camera-tuan` · `cameras*` CRUD · `detect-assets` · ERP.* · Domains/Master.

## 7. Dual / Design handoff

| Field | Value |
|-------|-------|
| Dual | SwiftUI + Compose · same zones · same BFF · **cấm** WebView / mfeStdUrl |
| Labels | lookup `cam.*` · `cam.sheet.*` · title `cam.title` |
| Prototype | Design: `prototype/ios/index.html` · `prototype/android/index.html` · reviewUrl |
| Peer | Keep `cam-patrol` DES-MOB screen · slug `camera-tuan` = BY-URL native |
| Pattern B | validationBanner always-on submit · validate on click |
| next | `/agent-design-mobile` · autoApprove ON |

## 8. Gaps (carry)

| ID | Note |
|----|------|
| GAP-MOB-CT-NAV-01 | Dual route `/camera-tuan` · packKind sheet |
| GAP-MOB-CT-SCR-01 | Dual Design pack + reviewUrl |
| GAP-MOB-CT-API-01 | Same BFF proxy · cấm invent |
| GAP-MOB-CT-FRAME-01 | Frame/edge evidence required |
| GAP-MOB-CT-VAL-01 | Pattern B |
| GAP-MOB-CT-PEER-01 | Peer cam-patrol keep |
| GAP-MOB-CAM-SCORE-01 | Ẩn score chrome giả |
| GAP-MOB-CT-EDGE-01 | edge-sync dual parity · SA/Dev |

## 9. Open questions

**none** — analy UNCLEAR=none · hash skip · CTX + control-hint + real-data PASS.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | 2026-11-20T01:30:00.000Z |
| versionGate | aligned-prior |
| contentHash | sha256:camera-tuan-po-requirement-20261120 |
| priorAnalyHash | sha256:camera-tuan-control-hint-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=aligned-prior -->
