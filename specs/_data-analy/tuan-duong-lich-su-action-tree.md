# Action tree — tuan-duong-lich-su (verify BY-URL + HistoryPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `HistoryPage.tsx`  
Verify web zones — **không** bịa nút.

```
tuan-duong-lich-su                 ← kind=list · /tuan-duong/lich-su · **this turn**
├── (filter sheet)                 ← in-page · scope patrol-journal · **không** enqueue
├── (search / chip / print)        ← in-page chrome · **không** enqueue
├── tuan-duong-detail              ← row-history-{sessionId} · enqueue
└── tuan-duong                     ← back / parent hub · cite
```

Print modal = in-page · **không** enqueue.  
Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `tuan-duong-lich-su` | `tuan-duong` | Nhật ký / lịch sử | `/tuan-duong/lich-su` `HistoryPage` · `sc-patrol-history` | list | unique | peer `patrol-history` cite | `LinmListRow` · `LinmBadge` · `LinmSearchField` · official print | **this turn** `task_48f831aa` |
| `tuan-duong-detail` | `tuan-duong-lich-su` | Chi tiết ca | `row-history-*` → `/tuan-duong/:id` | sheet | unique | — | ListRow tap | **pending_confirm** |
| `tuan-duong` | — | Hub parent | back / quick entry | hub | shared_action | — | — | cite done |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Search | in-page query |
| Filter sheet / chip / Today / Apply | filter chrome · scope `patrol-journal` |
| Print / OfficialPrintModal | toolbar · local modal |
| Day headers / point rail | display |
| Loading / empty | chrome |
| Foot / watermark | **cấm** ship |

**GAP-MOB-ACT-01:** không. List = 1 slug `tuan-duong-lich-su`.  
**GAP-MOB-ACT-02:** không. Row có route = sibling detail.  
**GAP-MOB-ACT-03:** sibling `tuan-duong-detail` → enqueue `pending_confirm` (không start).  
**GAP-MOB-ACT-07:** không enqueue typed CRUD / Excel Kind A–G · print official = in-page ok.

## Peer / Activity (cấm gộp)

| feature | Note |
|---------|------|
| `patrol-history` · `patrol-history-detail` | peer P1 · cite parity · **cấm** overwrite |
| `giam-sat-tuan-duong` · `giam-sat-tk-gs-td` | supervise / Activity journal · **≠** field nhật ký |
| `tuan-duong` hub / mo-ca / diem-tuan / ket-ca | siblings · **không** gộp vào slug |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:36:12.000Z |
| versionGate | ok |
| contentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_48f831aa` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
