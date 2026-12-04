# Implement Android — cong-viec-nhat-ky

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| platform | Android |
| status | **done** |
| tasks | T-AND-CVNK-01..04 |
| zone | `testTag("sc-cv-nhat-ky")` · `DES-MOB-CVNK` · `WORK-G` · FormMode=view |
| route | `/cong-viec/nhat-ky?id=` · Nav `cong-viec-nhat-ky/{id}` |
| API | `GET maintenance/work-orders/{id}` · timeline = `DeriveWorkOrderTimelineUseCase` · **cấm** `…/logs` |
| Step 4b | N/A |
| builtAt | `2026-11-20T00:15:00.000Z` |
| contentHash | sha256:cong-viec-nhat-ky-and-20261120a |

## Delivered

| Task | DoD |
|------|-----|
| T-AND-CVNK-01 | `CongViecNhatKyScreen` · TopBar · back → cong-viec · entry act.log done · deep link |
| T-AND-CVNK-02 | `#wo-header` GetById (title/code/status/route/type) · `#ro-hint` · busy overlay |
| T-AND-CVNK-03 | `#timeline` client-derive newest-first · empty copy dual |
| T-AND-CVNK-04 | `#banner-missing` / toast+`#btn-retry` · **cấm** AlertDialog · `assembleDebug` **PASS** |

## Files

- `presentation/feature/congviecnhatky/CongViecNhatKy{Screen,ViewModel,UiState}.kt`
- `presentation/navigation/FeatureDeepLink.kt` — `cong-viec/nhat-ky` → CongViec `__nhatKy`
- `presentation/navigation/MainTabScreen.kt` — WorkStack route + deep link navigate
- `presentation/feature/congviec/CongViecList{Screen,ViewModel}.kt` — `onOpenNhatKy`
- `presentation/copy/LinmCopy.kt` — `cv.nhatKy.*`

## Build

```
./gradlew :app:assembleDebug
→ BUILD SUCCESSFUL
```

## Peer / OUT

- Peer `mntlog/` giữ nguyên (không overwrite)
- OUT: invent history API · progress POST · comments · export · mfeStdUrl · AlertDialog
