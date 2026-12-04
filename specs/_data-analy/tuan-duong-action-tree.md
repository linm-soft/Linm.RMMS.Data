# Action tree — tuan-duong (verify BY-URL + PatrolHubPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `PatrolHubPage.tsx` / paths  
Verify web zones — **không** bịa nút.

```
tuan-duong                         ← kind=hub · /tuan-duong · **this turn**
├── tuan-duong-mo-ca               ← btnOpenSession · enqueue
├── (start-options begin-shift)    ← POST sessions · in-hub · **không** enqueue slug
├── tuan-duong-diem-tuan           ← pin draft · enqueue
├── tuan-duong-session-diem-tuan   ← pin/check-in live · enqueue
├── tuan-duong-detail              ← today row / hero tap · enqueue
├── tuan-duong-lich-su             ← quick history · enqueue
├── tuan-duong-ket-ca              ← (từ detail) · enqueue · **không** trên hub
├── cham-cong                      ← segment · enqueue
├── ban-do-tuan                    ← hero map + quick · enqueue
├── phan-anh                       ← quick field-reflect · enqueue
├── camera-tuan                    ← quick cam-patrol · enqueue
├── giam-sat                       ← quick supervise (qlHat) · enqueue
├── luu-tru                        ← nav sync + quick offline · enqueue
└── tuan-kiem                      ← menuMode redirect · enqueue (không gộp)
```

Tab field Tuần đường = `shell-tabs` `shared_kit` — **không** enqueue.  
Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `tuan-duong` | — | Field tab / hub | `/tuan-duong` `PatrolHubPage` | hub | shared_action owner | peer `patrol-home` cite | `LinmHeroCard` · `LinmKpiStrip` · `LinmListRow` | **this turn** `task_c10bacd4` |
| `tuan-duong-mo-ca` | `tuan-duong` | Mở ca | `btnOpenSession` · `/mo-ca` | sheet | unique | — | `LinmPrimaryButton` | **pending_confirm** |
| `tuan-duong-diem-tuan` | `tuan-duong` | Ghim / điểm draft | `btnPinHere` draft | sheet | unique | — | GPS handoff | **pending_confirm** |
| `tuan-duong-session-diem-tuan` | `tuan-duong` | Ghi điểm live | `btnCheckIn` / pin live | sheet | unique | — | GPS | **pending_confirm** |
| `tuan-duong-detail` | `tuan-duong` | Chi tiết ca | today / hero | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `tuan-duong-lich-su` | `tuan-duong` | Nhật ký / lịch sử | quick.history | list | unique | — | `LinmListRow` | **pending_confirm** |
| `tuan-duong-ket-ca` | `tuan-duong-detail` | Kết ca | CloseSessionPage | sheet | unique | — | PUT sessions | **pending_confirm** |
| `cham-cong` | `tuan-duong` | Chấm công | segment idx 1 | hub | unique | — | `LinmSegment` | **pending_confirm** |
| `ban-do-tuan` | `tuan-duong` | Bản đồ ca | hero + quick.map | map | unique | — | `LinmListRow` | **pending_confirm** |
| `phan-anh` | `tuan-duong` | Ghi nhận hư hỏng | quick.reflect | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `camera-tuan` | `tuan-duong` | Thu thập camera | quick.cam | sheet | unique | — | `LinmListRow` | **pending_confirm** |
| `giam-sat` | `tuan-duong` | Giám sát | quick.supervise | list | unique | — | qlHat only | **pending_confirm** |
| `luu-tru` | `tuan-duong` | Lưu trữ | nav sync + quick.offline | list | unique | — | badge | **pending_confirm** |
| `tuan-kiem` | `tuan-duong` | Redirect menuMode | effect | hub | unique | — | replace nav | **pending_confirm** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Tab field Tuần đường | `shell-tabs` |
| Segment idx 0 Tuần đường | in-page · this slug |
| Section «Hôm nay» / «Thao tác nhanh» | label · không route |
| Signal / offline badge | chrome display |
| Start-options POST success | in-hub mutate · rồi nav detail |
| Foot / watermark | **cấm** ship |

**GAP-MOB-ACT-01:** không. Hub = 1 slug `tuan-duong`.  
**GAP-MOB-ACT-02:** không. Action có route = sibling.  
**GAP-MOB-ACT-03:** sibling route → enqueue `pending_confirm` (không start).  
**GAP-MOB-ACT-07:** không enqueue FilterBar/export/typed CRUD trên hub.

## Peer / Activity (cấm gộp)

| feature | Note |
|---------|------|
| `patrol-home` | peer P1 · cite parity · **cấm** overwrite |
| `cuc-tuan-tuan-duong` · `hoat-dong-tuan-tuan-duong` | Activity list · **khác** field hub |
| `giam-sat-tuan-duong` | supervise road list · entry từ `giam-sat` / home · **không** gộp |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:32:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
