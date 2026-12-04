# Dev — Implement Android — cuc-nghiem-thu-danh-sach-detail

| Field | Value |
|-------|-------|
| Feature | `cuc-nghiem-thu-danh-sach-detail` |
| Title | [Mobile] Chi tiết nghiệm thu (Cục) |
| Role | `dev-android` · `/agent-dev-android` · `/dev-android-compose` · `/dev-ui-review` |
| Status | **done** |
| changeScope | `new_page` · sheet RO hide-null |
| route_confirm | **route_a** |
| taskId | `task_4659be78` · T-AND-CUC-NGHIEM-THU-DANH-SACH-DETAIL |
| build | **PASS** · `./gradlew assembleDebug` |
| updatedAt | `2026-11-19T04:48:33.000Z` |
| skillVersion | `2026.11.18.1` |
| contentHash | `sha256:cntdd-detail-android-ph10-20261119` |
| priorContentHash | `sha256:cntdd-detail-tl-task-20261119-045000` |

## Screen

| | |
|--|--|
| Slug | `#sc-cuc-nghiem-thu-danh-sach-detail` · `DES-MOB-ACCEPT-DETAIL` · `data-testid=cuc-nghiem-thu-danh-sach-detail` |
| Pattern | PH-10 · LinmDetailField hide-null · EmptyChrome + retry · **cấm** write / scores / media / invent API |
| Entry | list `cuc-nghiem-thu-danh-sach` → `cuc-nghiem-thu-danh-sach-detail/{id}` |
| Back | LinmTopBar **Nghiệm thu** → pop list |
| API | `GET patrol/nghiem-thu/{id}` · `FetchNghiemThuDetailUseCase` · Hilt VM |
| Fields | code/template/route/km/status/result/resultNote/inspectedAt/workStarted/workEnded/assignee/zone/fieldInfo/note · hide-null |

## Files

| Layer | Path |
|-------|------|
| Screen / VM / State | `…/cucnghiemthudanhsachdetail/*` |
| Nav | `MainTabScreen.kt` · route `cuc-nghiem-thu-danh-sach-detail/{id}` |
| List wire | `CucNghiemThuDanhSachScreen` `onOpenDetail` · removed pending toast |
| Use case | `FetchNghiemThuDetailUseCase` (reuse) |
| API | `ApiService.nghiemThuById` (reuse) |
| Copy | `presentation/copy/LinmCopy.kt` · `accept.detail.*` |

## Verify

- assembleDebug · **PASS**
- BFF reuse catch-all · Step 4b **N/A** · **cấm** mfeStdUrl / e2e ở role Dev
