# Action tree — cong-viec (verify BY-URL + WorkListPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `WorkListPage.tsx` / `paths.ts`  
Verify web zones — **không** bịa nút.

```
cong-viec                          ← kind=list · /cong-viec · **this turn**
├── (mode=assign embed)            ← ?mode=assign · AssignFormPage in-slug · **không** enqueue slug
├── cong-viec-detail               ← card press · enqueue
├── cong-viec-tien-do              ← act.progress · enqueue
├── cong-viec-nhat-ky              ← act.log (done) · enqueue
├── cong-viec-trao-doi             ← act.chat · enqueue
├── uoc-luong                      ← hub+/act.estimate · enqueue
└── van-de                         ← hub when !incidentId · enqueue (peer list)
```

Tab Work = `shell-tabs` `shared_kit` — **không** enqueue.  
Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `cong-viec` | — | Work tab / list | `/cong-viec` `WorkListPage` `GV-W` | list | shared_action owner | peer `mnt-list` · `web-rmms-work` cite | `LinmSearchField` · `LinmListCard` · filter sheet | **this turn** `task_fb2905fb` |
| `cong-viec-detail` | `cong-viec` | Chi tiết WO | card → `/cong-viec/:id` | sheet | unique | — | `LinmListCard` | **pending_confirm** |
| `cong-viec-tien-do` | `cong-viec` | Cập nhật tiến độ | act.progress | sheet | unique | peer `mnt-progress` | sync icon | **pending_confirm** |
| `cong-viec-nhat-ky` | `cong-viec` | Nhật ký xử lý | act.log | list | unique | peer `mnt-log` | list icon | **pending_confirm** |
| `cong-viec-trao-doi` | `cong-viec` | Trao đổi | act.chat | sheet | unique | peer `mnt-chat` | chat icon | **pending_confirm** |
| `uoc-luong` | `cong-viec` | Ước lượng / giao | hub+/plus | sheet | unique | peer estimate | plus | **pending_confirm** |
| `van-de` | `cong-viec` | Chọn sự cố để giao | hub (!incidentId) | list | unique | — | hub row | **pending_confirm** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Tab Work | `shell-tabs` |
| Header «Lọc» / filter sheet | in-page chrome · không route |
| ManagerFilterBand / org group | filter chrome |
| Search field | in-page |
| Status / empty / loading / offline toast | display |
| `?mode=assign` embed | in-slug mutate surface · **không** BY-URL slug mới |
| Foot / watermark | **cấm** ship |

**GAP-MOB-ACT-01:** không. List = 1 slug `cong-viec`.  
**GAP-MOB-ACT-02:** không. Action có route = sibling.  
**GAP-MOB-ACT-03:** sibling route → enqueue `pending_confirm` (không start).  
**GAP-MOB-ACT-07:** không enqueue FilterBar/export/typed CRUD trên list.

## Peer (cấm gộp / overwrite)

| feature | Note |
|---------|------|
| `mnt-list` | peer native P1 · cite parity · **cấm** overwrite |
| `web-rmms-work` | peer MFE work list · cite · **cấm** overwrite |
| `mnt-progress` · `mnt-log` · `mnt-chat` | peer CTX names · native BY-URL = `cong-viec-*` |
| `cuc-ke-hoach-thong-tin*` | Activity plan list · **khác** field Work tab |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-action-tree-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
