# Action tree — tuan-kiem (verify BY-URL + InspectHubPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `InspectHubPage.tsx` / paths  
Verify web zones — **không** bịa nút.

```
tuan-kiem                          ← kind=hub · /tuan-kiem · **this turn**
├── tuan-kiem-mo-dot               ← btnOpenInspect / assigned start · enqueue
├── tuan-kiem-detail               ← hero / active / ended row · enqueue
├── tuan-kiem-nhom                 ← work bao-ve|hu-hong|atgt · enqueue
├── tuan-kiem-viec                 ← (từ nhom) · enqueue · **không** trên hub
├── tuan-kiem-so                   ← work nhat-ky · enqueue
├── tuan-kiem-so-line              ← (từ so) · enqueue
├── tuan-kiem-ket-ca               ← work tam-dung (?action=tam-dung) · enqueue
├── tuan-kiem-diem-tuan            ← (từ detail) · enqueue · **không** trên hub
├── tan-suat                       ← work tan-suat · enqueue
└── (chain van-de / phat-hien*)    ← từ nhom/viec / tuan-kiem-context · **không** gộp hub
```

Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `tuan-kiem` | — | Field hub tuần kiểm | `/tuan-kiem` `InspectHubPage` | hub | shared_action owner | peer `tuan-duong` cite | `LinmHeroCard` · `LinmListRow` · Primary | **this turn** `task_5505f9ea` |
| `tuan-kiem-mo-dot` | `tuan-kiem` | Mở / thêm ca | `btn-open-inspect` · assigned | sheet | unique | — | `LinmPrimaryButton` | **pending_confirm** |
| `tuan-kiem-detail` | `tuan-kiem` | Chi tiết đợt | hero / active / ended | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `tuan-kiem-nhom` | `tuan-kiem` | Nhóm việc | work bao-ve/hu-hong/atgt | list | unique | — | tile | **pending_confirm** |
| `tuan-kiem-viec` | `tuan-kiem-nhom` | Việc / duty | InspectDutyPage | sheet | unique | — | — | **pending_confirm** |
| `tuan-kiem-so` | `tuan-kiem` | Sổ / nhật ký | work nhat-ky | list | unique | — | tile | **pending_confirm** |
| `tuan-kiem-so-line` | `tuan-kiem-so` | Dòng sổ | so/:findingId | sheet | unique | — | — | **pending_confirm** |
| `tuan-kiem-ket-ca` | `tuan-kiem` | Tạm dừng / kết ca | work tam-dung · paths.inspectPause | sheet | unique | — | PUT sessions | **pending_confirm** |
| `tuan-kiem-diem-tuan` | `tuan-kiem-detail` | Điểm tuần | CheckInSheet | sheet | unique | — | — | **pending_confirm** |
| `tan-suat` | `tuan-kiem` | Tần suất | work tan-suat | list | unique | — | tile | **pending_confirm** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Large title Tuần kiểm | chrome |
| Section «Việc tuần kiểm» / «Đợt đang kiểm» / «Đã kết thúc» | label · không route |
| Banner needSession / pickSession | toast chrome |
| Foot / watermark | **cấm** ship |

**GAP-MOB-ACT-01:** không. Hub = 1 slug `tuan-kiem`.  
**GAP-MOB-ACT-02:** không. Action có route = sibling.  
**GAP-MOB-ACT-03:** sibling route → enqueue `pending_confirm` (không start).  
**GAP-MOB-ACT-07:** không enqueue FilterBar/export/typed CRUD trên hub.

## Peer / Activity (cấm gộp)

| feature | Note |
|---------|------|
| `tuan-duong` | peer field hub tuần đường · cite · **cấm** overwrite |
| `cuc-tuan-tuan-kiem` · `hoat-dong-tuan-tuan-kiem` | Activity list · **khác** field hub |
| `giam-sat-tuan-kiem` | supervise · **không** gộp |
| `tuan-kiem-context` | chain sự cố/sổ/báo cáo · cite · **không** owner hub |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T22:47:35.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
