# Demo parity — cuc-tai-san-tra-cuu-detail

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| packKind | sheet |
| status | **closed** (Must) |
| hashSkip | yes · prior analy contentHash · **GAP-DES-DEMO-RESCAN-01** |
| peer | web `AssetSearchDetailPage` `PH-10` · **cấm** mfeStdUrl |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu-detail` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu-detail` |

## Must (closed)

| ID | Check | iOS | Android |
|----|-------|-----|---------|
| M1 | `#sc-cuc-tai-san-tra-cuu-detail` + `data-testid=cuc-tai-san-tra-cuu-detail` + `PH-10` | pass | pass |
| M2 | Title «Chi tiết tài sản» · back list | pass | pass |
| M3 | RO fields Mã/Tên/Loại/Tuyến/KM/Trạng thái/Định vị/Cập nhật · label 13 / value ≥16 | pass | pass |
| M4 | pinMap «Xem trên bản đồ» · disabled !coords · **cấm** embed | pass | pass |
| M5 | Empty «Không tìm thấy tài sản.» + Thử lại | pass | pass |
| M6 | Loading «Đang tải…» · toast loadError · **cấm** alert | pass | pass |
| M7 | **cấm** Edit/Save/export/FAB/filter/Tab 5 / list search | pass | pass |
| M8 | Copy VN LOOKUP · **cấm** device watermark / «Có mạng» | pass | pass |

## Should

| ID | Check | Notes |
|----|-------|-------|
| S1 | State-bar Pin ON/OFF | design-only toggle · runtime = coords gate |
| S2 | Twin hoat-dong detail | pending_confirm · **cấm** auto |

## Won't

| ID | Item |
|----|------|
| W1 | Typed CRUD / invent path |
| W2 | Embed map engine on this slug |
| W3 | Re-scan demo HTML / crawl CTX |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.08.25.01 |
| generatedAt | 2026-11-19T05:45:00.000Z |
| versionGate | ok |
| taskId | `task_5bcc5388` |
| status | closed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.08.25.01 versionGate=ok -->
