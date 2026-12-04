# Dev — Implement iOS — anh-vi-tri

| Field | Value |
|-------|-------|
| feature | `anh-vi-tri` |
| platform | iOS |
| this role | `dev` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`sheet` · BY-URL `/anh-vi-tri` |
| taskId | `T-IOS-AVT` · queue `task_efd6cb67` |
| updatedAt | `2026-11-20T11:45:00.000Z` |
| autoApprove | ON |
| peer | `photo-geo-capture` **keep** · reuse `PhotoGeoCapture/*` · **cấm** overwrite/delete |

## Delta this turn

| Area | Note |
|------|------|
| BY-URL | `FeatureDeepLink.isAnhViTri` · `/anh-vi-tri` → `AppRouter.openAnhViTri()` present `#sheet-pgc` |
| Sheet | Reuse peer `PhotoGeoCaptureView` + VM · accessibility `anh-vi-tri` overlay · zones proto 1-1 |
| Flow | still → gim 1 pin → meta → map HITL → `files/*` `purpose=photo-geo-capture` → Use/Cancel |
| Hosts | FieldReflect · VisCapture · IncidentCreate PhotoRow `openCapture('photo-geo')` · **giữ** |
| Geo | photographer ≠ object · HITL SSOT · conf>30 m banner · GPS deny `DES-MOB-GPS-DENY` |
| API | App→Bff only · init→PUT→commit · optional `ai-vision/detect` · **cấm** invent `anh-vi-tri*` / ERP.* |
| Tab | Shell 5 tab **giữ** · hide khi sheet open · `tabs: none` |
| Step 4b | **N/A** (SA sidecar · MediaIds/HasGps) |

## Build gate

| Check | Result |
|-------|--------|
| `xcodegen generate` | **PASS** |
| `xcodebuild` dest **iPhone 17 Pro** | **PASS** |
| Invent anh-vi-tri / photo-geo API / ERP.* / mfeStdUrl | **none** |
| Step 4b / BFF write | **n/a** |

## Paths

- `App/FeatureDeepLink.swift` · `isAnhViTri`
- `App/AppRouter.swift` · `showAnhViTriSheet` · `openAnhViTri()`
- Peer reuse: `Presentation/Features/PhotoGeoCapture/*`
- Hosts: FieldReflect / VisCapture / IncidentCreate

## UI review (frame)

- Must: 0 · zones `#sheet-pgc` · `#capture-preview` · `#btn-shutter` · `#gim-pin` · `#meta-card` rows · `#map-confirm` · `#btn-use` · `#btn-cancel` · `#modal-gps`
- Debt: offline **file** upload queue = toast fail · **cấm** fake attachmentId (compute on-device OK)

## Covers

T-AVT-01…06 · T-IOS-AVT

---
<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 schemaVersion=1 -->
