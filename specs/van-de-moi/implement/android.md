# Dev — Implement Android — van-de-moi

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| platform | Android |
| this role | `dev` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| status | **confirmed** |
| changeScope | `new_page` · packKind=`sheet` · BY-URL `/van-de/moi` · `#INC-N` / `DES-MOB-INC-FORM` |
| taskId | `T-AND-VDM` · queue `task_1bb4b7ed` |
| updatedAt | `2026-11-20T15:00:00.000Z` |
| autoApprove | ON |
| peer | `incident-create` **keep** · `phan-anh` **keep** · PhotoRow → `anh-vi-tri` · **cấm** overwrite |
| dual | zones 1-1 iOS (`GAP-MOB-VDM-DUAL-01`) |

## Delta this turn

| Area | Note |
|------|------|
| BY-URL | `AppDeepLinkTarget.VanDeMoi` · `/van-de/moi` → Incident tab · `van-de-moi` composable |
| Sheet | New `VanDeMoiScreen` / VM / UiState · pick→form→Create · full screen |
| Entry | van-de FAB → `van-de-moi` · trang-chu QuickIncident → `onOpenVanDeMoi` |
| PhotoRow | peer PhotoGeoCapture · MediaIds ≤10 |
| GPS | `GpsDenyDialog` · Create blocked |
| Sessions / checklist / GIS / Create | same contract as iOS · live-only · App→Bff |
| Tab | Shell tabs **giữ** · `tabs: none` |
| Step 4b | **N/A** |

## Build gate

| Check | Result |
|-------|--------|
| `./gradlew :app:assembleDebug` | **PASS** |
| Invent `van-de*` / ERP.* / mfeStdUrl | **none** |
| Step 4b / BFF write | **n/a** |

## Paths

- `presentation/feature/vandemoi/*` · `domain/model/VanDeMoiModels.kt`
- `presentation/navigation/FeatureDeepLink.kt` · `VanDeMoi`
- `MainActivity` · `AppNavHost` · `MainTabScreen` IncidentStack `van-de-moi`
- `presentation/feature/trangchu/*` · QuickIncident → VanDeMoi
- Copy: `vdm.pick.title` · `vdm.form.title` · `vdm.back` · `vdm.pick.back`

## UI review (frame)

- Must: `#INC-N` · `#sc-pick` · `#sc-form` · same zone ids as iOS / proto
- Debt: ResolvedOnSite→description · optional image-marks

## Covers

T-VDM-AND-01…03 · T-AND-VDM

---
<!-- Version meta: skillId=agent-dev-android skillVersion=2026.11.18.1 schemaVersion=1 -->
