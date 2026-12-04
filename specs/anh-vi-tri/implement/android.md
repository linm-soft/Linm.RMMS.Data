# Dev — Implement Android — anh-vi-tri

| Field | Value |
|-------|-------|
| feature | `anh-vi-tri` |
| platform | Android |
| this role | `dev` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`sheet` · BY-URL `/anh-vi-tri` |
| taskId | `T-AND-AVT` · queue `task_efd6cb67` |
| updatedAt | `2026-11-20T11:45:00.000Z` |
| autoApprove | ON |
| peer | `photo-geo-capture` **keep** · reuse `photogeocapture/*` · **cấm** overwrite/delete |
| dual | `GAP-MOB-AVT-DUAL-01` · zones 1-1 iOS |

## Delta this turn

| Area | Note |
|------|------|
| BY-URL | `AppDeepLinkTarget.AnhViTri` · MainActivity → MainTabScreen present `#sheet-pgc` |
| Sheet | Reuse peer `PhotoGeoCaptureSheet` + VM · testTag `anh-vi-tri` wrapper |
| Flow | still → gim 1 pin → meta → map HITL → `files/*` `purpose=photo-geo-capture` → Use/Cancel |
| Hosts | IncidentCreate · VisCapture · FieldReflect PhotoRow `TapCamera` · **giữ** |
| Geo | photographer ≠ object · HITL SSOT · conf>30 m banner · `GpsDenyDialog` |
| API | App→Bff only · init→PUT→commit · optional detect · **cấm** invent path / ERP.* |
| Tab | NavigationBar **giữ** · hide khi sheet · `tabs: none` |
| Step 4b | **N/A** |

## Build gate

| Check | Result |
|-------|--------|
| `./gradlew :app:assembleDebug` | **PASS** |
| Invent anh-vi-tri / photo-geo API / ERP.* / mfeStdUrl | **none** |
| Step 4b / BFF write | **n/a** |

## Paths

- `presentation/navigation/FeatureDeepLink.kt` · `AnhViTri`
- `app/MainActivity.kt` · `AppNavHost.kt` · `MainTabScreen.kt`
- Peer reuse: `presentation/feature/photogeocapture/*`
- Hosts: incident / vis-capture / field-reflect

## UI review (frame)

- Must: 0 · same zone ids as iOS/proto
- Debt: offline file upload queue = fail toast · **cấm** fake attachmentId

## Covers

T-AVT-01…06 · T-AND-AVT

---
<!-- Version meta: skillId=agent-dev-android skillVersion=2026.11.18.1 schemaVersion=1 -->
