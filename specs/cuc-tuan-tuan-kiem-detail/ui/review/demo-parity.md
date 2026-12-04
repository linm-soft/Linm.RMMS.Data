# Demo parity — cuc-tuan-tuan-kiem-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-kiem-detail` |
| packKind | sheet |
| status | **closed** (Must) |
| hashSkip | yes · prior analy `sha256:cttkd-detail-analy-20261119-024147` · **GAP-DES-DEMO-RESCAN-01** |
| peer | web `PatrolInspectDetailPage` `PH-10` · **cấm** mfeStdUrl |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-kiem-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-kiem-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-kiem-detail` |

## Must (closed)

| ID | Check | iOS | Android |
|----|-------|-----|---------|
| M1 | `#sc-cuc-tuan-tuan-kiem-detail` + `data-testid=cuc-tuan-tuan-kiem-detail` + `PH-10` | pass | pass |
| M2 | Title «Chi tiết phát hiện» · back list «Tuần kiểm» | pass | pass |
| M3 | RO fields Mã/Loại/Trạng thái/Hạng mục/KM/Phía/Phạm vi/Nguồn/Tuyến/Hạn xử lý/Mô tả · label 13 / value ≥16 | pass | pass |
| M4 | Empty «Không tìm thấy phát hiện.» + Thử lại | pass | pass |
| M5 | Loading «Đang tải…» · toast loadError · **cấm** alert | pass | pass |
| M6 | **cấm** Edit/Save/Recheck/export/FAB/filter/pinMap/Tab 5 | pass | pass |
| M7 | Copy VN LOOKUP · **cấm** device watermark / «Có mạng» | pass | pass |
| M8 | Dual chrome iOS nav-text · Android icon-only back | pass | pass |

## Should

| ID | Check | Notes |
|----|-------|-------|
| S1 | State-bar content/loading/empty/toast | design-only · runtime = GET states |
| S2 | Twin hoat-dong-tuan-tuan-kiem-detail | pending_confirm · **cấm** auto |

## Won't

| ID | Item |
|----|------|
| W1 | Typed CRUD / invent path / recheck |
| W2 | Embed map / pinMap on this slug |
| W3 | Re-scan demo HTML / crawl CTX |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.08.25.01 |
| generatedAt | 2026-11-19T02:55:00.000Z |
| versionGate | ok |
| taskId | `task_8b7188a3` |
| status | closed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 versionGate=ok -->
