# UX analy — camera-tuan (`/mobile-ui-ux-analy`)

| Field | Value |
|-------|-------|
| feature | `camera-tuan` |
| packKind | `sheet` |
| changeScope | `new_page` |
| status | **PASS** |
| prior | DA control-hint + real-data · PO requirement · hash skip |
| generatedAt | `2026-11-20T08:30:00.000Z` |

## §1 Goals / users

- Field tuần đường: mở Camera tuần từ hub / tuan-duong, gắn GPS + session stamp, nhận diện sự cố/biển báo, xác nhận tạo sự cố hoặc bỏ qua.
- Guest → login; không ca đang tuần → CTA mở ca; offline → queue, không fake 200.

## §2 IA / zones

| Zone id | Role | Priority |
|---------|------|----------|
| `#sc-cam-patrol` | Screen owner | P0 |
| `#cpGuestGate` | Auth gate | P0 |
| `#emptyNoSession` | Session gate | P0 |
| `#offlineBanner` / `#validationBanner` | Pattern B | P0 |
| `#cpModel` · `#btnRun` · source · `#cpMinScore` | Controls | P0 |
| `#finder` + stamps | Preview + evidence | P0 |
| `#captureList` | Events | P0 |
| `#btnConfirm` / `#btnSkip` | Actions | P0 |
| `#formSheet` | Confirm create | P0 |
| `#modal-gps` / `#leaveModal` | Blocking | P1 |

tabs/filter/export/toolbar = **none**.

## §3 Primary flows

1. **US-01 Entry/session** — auth ok → GET sessions → stamp live · empty → CTA mở ca.
2. **US-02 Finder/GPS** — Camera/file + Acc≤30 stamp · deny/poor → modal/banner · **cấm** fake GPS.
3. **US-03 Detect** — Run + frame/file → detect/edge · append list · fail toast · **cấm** fake class.
4. **US-04 Confirm/skip** — Confirm → formSheet → POST incident+/files · Skip clear + toast.
5. **US-05 Offline** — banner + queue · **cấm** fake SC.

## §4 Validation (Pattern B)

| Trigger | Rule | UI |
|---------|------|-----|
| Confirm click | GPS Acc≤30 + có capture | `validationBanner` |
| Confirm click | session active | banner / empty gate |
| Detect | non-null frame/file | toast fail nếu empty |
| Sheet save | required `cam.sheet.*` | inline + banner |
| Submit | always-on CTA · validate on click | **không** disable-only |

## §5 Device AC

| Factor | Behavior |
|--------|----------|
| Camera | grant → finder · deny → toast · không detect |
| File | image/video picker → preview |
| GPS | Acc≤30 chốt stamp · deny/Acc>30 modal on action |
| Offline | banner + queue |
| On-device AI | model Sự cố/Biển báo · edge-sync |
| Biometric / Map / Push | n/a |

## §6 Empty / error / loading

| State | Copy / UI |
|-------|-----------|
| Loading | Đang tải… |
| Guest | Empty + Đăng nhập |
| No session | Empty + Mở ca tuần |
| Detect fail | Toast Không nhận diện được… |
| POST fail | Banner / queue |
| Leave dirty | leaveModal |

## §7 A11y / dual parity

- Hit ≥44pt (iOS) / 48dp (Android); Dynamic Type / M3 type scale.
- VoiceOver / TalkBack labels trên Run, Confirm, Skip, model, source.
- Copy VN parity dual; iOS back text **Tuần đường**, Android icon-only.
- Score %: demo only · `?ship=1` ẩn.

## §8 Risks / OUT

- Peer `cam-patrol` keep — không overwrite.
- OUT: invent API · ERP.* · mfeStdUrl · Excel · cam-view / camera-connect · fake GPS/class/SC.

## §9 Gate

| Check | Result |
|-------|--------|
| Zones ↔ controlHint | **PASS** |
| Pattern B | **PASS** |
| Device AC | **PASS** |
| Dual reviewUrl | **PASS** |
| Hash skip (no demo re-scan) | **PASS** |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T08:30:00.000Z |
| contentHash | sha256:camera-tuan-control-hint-20261120 |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 -->
