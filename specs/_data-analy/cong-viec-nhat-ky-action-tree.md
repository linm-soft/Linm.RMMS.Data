# Action tree — cong-viec-nhat-ky (verify BY-URL + MntLogPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `MntLogPage.tsx` / peer `mnt-log`  
Verify web zones — **không** bịa nút.

```
cong-viec                          ← parent list · act.log (done)
└── cong-viec-nhat-ky              ← /cong-viec/nhat-ky?id= · **this turn**
    ├── (woHeader)                 ← cùng slug display · **cấm** enqueue
    └── (timeline rows)            ← cùng slug derive · **cấm** enqueue
```

Tab Work = `shell-tabs` `shared_kit` — **không** enqueue.  
Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `cong-viec-nhat-ky` | `cong-viec` | Nhật ký xử lý | `/cong-viec/nhat-ky` `MntLogPage` `WORK-G` | list | unique | peer `mnt-log` · `web-rmms-mnt-log` cite | timeline · TopBar | **this turn** `task_7e536c2e` |
| `cong-viec` | — | back / entry | act.log | list | reuse | — | list icon | **không** (parent) |
| `cong-viec-tien-do` | `cong-viec` | Cập nhật tiến độ | act.progress | sheet | unique | peer `mnt-progress` | — | **không** start |
| `cong-viec-trao-doi` | `cong-viec` | Trao đổi | act.chat | sheet | unique | peer `mnt-chat` | — | **không** start |
| `cong-viec-detail` | `cong-viec` | Chi tiết | card | sheet | unique | — | — | **không** start |
| `uoc-luong` | `cong-viec` | Ước lượng | plus | sheet | unique | — | — | **không** start |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| WO header | display bind |
| Timeline rows | display · derived |
| Empty / retry / toast | feedback UI |
| Back «Về danh sách» | chrome nav parent |
| roHint | caption readonly |
| Filter / export / typed CRUD | **không** trên slug · GAP-MOB-ACT-07 |

**GAP-MOB-ACT-01:** không. Log = 1 slug `cong-viec-nhat-ky`.  
**GAP-MOB-ACT-02:** không. Timeline/header = same-slug.  
**GAP-MOB-ACT-03:** sibling write surfaces → **không** start trong task analy.  
**GAP-MOB-ACT-07:** không enqueue FilterBar/export/typed CRUD.

## Peer (cấm gộp / overwrite)

| feature | Note |
|---------|------|
| `mnt-log` | peer native P1 · cite parity · **cấm** overwrite |
| `web-rmms-mnt-log` | peer MFE · `MntLogPage` · cite · **cấm** overwrite |
| `cong-viec` | parent list · entry act.log |
| `rpt-nhat-ky-cong-viec` | Kind E report — **khác** slug (cấm gộp) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-action-tree-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
