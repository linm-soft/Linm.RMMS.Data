# Implement iOS — cong-viec-nhat-ky

| Field | Value |
|-------|-------|
| feature | `cong-viec-nhat-ky` |
| platform | iOS |
| status | **done** |
| tasks | T-IOS-CVNK-01..04 |
| zone | `#sc-cv-nhat-ky` · `DES-MOB-CVNK` · `WORK-G` · FormMode=view |
| route | `/cong-viec/nhat-ky?id=` |
| API | `GET maintenance/work-orders/{id}` · timeline = `DeriveWorkOrderTimelineUseCase` · **cấm** `…/logs` |
| Step 4b | N/A |
| builtAt | `2026-11-20T00:15:00.000Z` |
| contentHash | sha256:cong-viec-nhat-ky-ios-20261120a |

## Delivered

| Task | DoD |
|------|-----|
| T-IOS-CVNK-01 | `CongViecNhatKyView` · LargeTitle «Nhật ký công việc» · back → cong-viec · entry act.log done · deep link |
| T-IOS-CVNK-02 | `#wo-header` bind GetById (title/code/status/route/type) · `#ro-hint` · busy overlay |
| T-IOS-CVNK-03 | `#timeline` client-derive newest-first · empty «Chưa có nhật ký» · no invent logs |
| T-IOS-CVNK-04 | `#banner-missing` / toast+`#btn-retry` · write none · xcodegen + xcodebuild **PASS** |

## Files

- `Presentation/Features/CongViecNhatKy/CongViecNhatKy{View,ViewModel,UiState}.swift`
- `App/FeatureDeepLink.swift` — `isCongViecNhatKy` + id extract
- `App/AppRouter.swift` — `showNhatKyFromWork` · `openCongViecNhatKy`
- `Presentation/Features/CongViec/CongViecListViewModel.swift` — `setOnOpenNhatKy`
- `Presentation/Shared/LinmCopy.swift` — `cv.nhatKy.*`

## Build

```
xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
→ PASS (exit 0)
```

## Peer / OUT

- Peer `MntLog` giữ nguyên (không overwrite)
- OUT: invent history API · progress POST · comments · export · mfeStdUrl · UIAlert
