# Action tree — trang-chu (verify BY-URL + HomePage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `HomePage.tsx` / `paths.ts`  
Verify web zones — **không** bịa nút.

```
trang-chu                     ← kind=hub · /trang-chu · **this turn**
├── dang-nhap                 ← guestLoginCta · enqueue
├── (guest FAQ/privacy)       ← local sheets · **không** enqueue
├── web-rmms-role-gate        ← activeView chip · enqueue
├── tuan-duong                ← qaPatrolPoint + gridPatrolMap · enqueue
├── van-de-moi                ← qaIncidentNew · enqueue
├── giam-sat-tuan-duong       ← superviseRoad (quan-ly) · enqueue
├── giam-sat-tk-gs-td         ← superviseRoad (tuan-kiem only) · enqueue
├── giam-sat-tuan-kiem        ← superviseInspect · enqueue
├── giam-sat-ban-do-camera    ← gridCameraMap · enqueue
├── giam-sat-tai-san          ← gridAssetDash · enqueue
├── tuan-kiem                 ← gridTuanKiem + findings + book (?group=) · enqueue **một** slug
├── cong-viec                 ← gridWork · enqueue
├── van-de                    ← gridIncident + gridAssign · enqueue **một** slug
├── tai-san                   ← gridAsset + walletAsset · enqueue
├── luu-tru                   ← gridOffline · enqueue
└── nghiem-thu                ← gridNghiemThu · enqueue
```

Tab Trang Chủ = `shell-tabs` `shared_kit` — **không** enqueue.  
Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `trang-chu` | — | Tab Trang Chủ / hub | `/trang-chu` `HomePage` | hub | unique | — | `LinmHomeGrid` · `LinmQuickActions` · `LinmWalletCard` | **this turn** `task_f20fca47` |
| `dang-nhap` | `trang-chu` | Đăng nhập | `guestLoginCta` | shell | unique | — | `LinmPrimaryButton` | **pending_confirm** |
| `web-rmms-role-gate` | `trang-chu` | View chip | `activeView` | shell | unique | — | chip | **pending_confirm** |
| `tuan-duong` | `trang-chu` | Điểm tuần / Tuần đường | `qaPatrolPoint` · `gridPatrolMap` | hub | shared_action owner | — | `LinmQuickItem` · `LinmHomeTile` | **pending_confirm** |
| `van-de-moi` | `trang-chu` | Ghi sự cố | `qaIncidentNew` | sheet | unique | — | `LinmQuickItem` | **pending_confirm** |
| `giam-sat-tuan-duong` | `trang-chu` | Giám sát tuần đường | `superviseRoad` | list | unique | — | card/tile | **pending_confirm** |
| `giam-sat-tk-gs-td` | `trang-chu` | GS tuần đường (tk mode) | `superviseRoad` only | list | unique | — | wide card | **pending_confirm** |
| `giam-sat-tuan-kiem` | `trang-chu` | Giám sát tuần kiểm | `superviseInspect` | list | unique | — | card/tile | **pending_confirm** |
| `giam-sat-ban-do-camera` | `trang-chu` | Bản đồ camera | `gridCameraMap` | map | unique | — | `LinmHomeTile` | **pending_confirm** |
| `giam-sat-tai-san` | `trang-chu` | Thông tin tài sản | `gridAssetDash` | hub | unique | — | `LinmHomeTile` | **pending_confirm** |
| `tuan-kiem` | `trang-chu` | Tuần kiểm / phiếu / sổ | `gridTuanKiem*` | hub | shared_action owner | — | `LinmHomeTile` | **pending_confirm** |
| `cong-viec` | `trang-chu` | Công việc | `gridWork` | list | unique | — | `LinmHomeTile` | **pending_confirm** |
| `van-de` | `trang-chu` | Vấn đề / Giao việc | `gridIncident` · `gridAssign` | list | shared_action owner | — | `LinmHomeTile` | **pending_confirm** |
| `tai-san` | `trang-chu` | Tài sản / ví | `gridAsset` · `walletAsset` | hub | shared_action owner | — | `LinmHomeTile` · `LinmWalletCard` | **pending_confirm** |
| `luu-tru` | `trang-chu` | Lưu trữ | `gridOffline` | list | unique | — | `LinmHomeTile` | **pending_confirm** |
| `nghiem-thu` | `trang-chu` | Công tác nghiệm thu | `gridNghiemThu` | list | unique | — | `LinmHomeTile` | **pending_confirm** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Tab Trang Chủ | `shell-tabs` |
| Guest FAQ / privacy sheets | in-page · static · **không** BY-URL feature |
| Section «Nghiệp vụ thường dùng» | `LinmSectionLabel` · không route |
| Foot watermark | **cấm** ship |
| Signal / org pill | chrome display |
| Notify badge UI | shell / sibling `thong-bao` (prefetch only trên hub) |

**GAP-MOB-ACT-01:** không. Hub = 1 slug `trang-chu`.  
**GAP-MOB-ACT-02:** không. Action có route = sibling.  
**GAP-MOB-ACT-03:** sibling route → enqueue `pending_confirm` (không start).  
**GAP-MOB-ACT-07:** không enqueue submit (không có).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T11:43:32.000Z |
| versionGate | ok |
| contentHash | sha256:261b4d38c8238b767ff672501a65b05fc8002071e32755239bd197db58816f9b |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
