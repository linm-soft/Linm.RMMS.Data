# Action tree — phat-hien (verify web FindingEntryPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `FindingEntryPage.tsx`  
Verify zone `TK-02` — **không** bịa nút.

```
home / Field                     ← parent entry · **không** implement turn này
└── phat-hien                    ← kind=hub · /phat-hien · TK-02 · **this turn**
    ├── guest → login            ← CTA Đăng nhập · peer auth · **không** enqueue
    ├── resolve GET sessions     ← status=Đang tuần · audience=self · filter Tuần kiểm · in-page · **không** enqueue
    ├── has session              ← replace → /phat-hien/:sessionId(?status=)
    │   └── phat-hien-session    ← enqueue riêng · list FIND-L · **không** gộp
    │       ├── phat-hien-moi    ← enqueue riêng · sheet
    │       ├── phat-hien-review ← enqueue riêng · sheet
    │       ├── phat-hien-sua    ← enqueue riêng · sheet
    │       └── phat-hien-detail ← enqueue riêng · sheet
    └── empty / btnToInspect     ← → /tuan-kiem · peer
        └── tuan-kiem            ← cite peer · **không** gộp start session
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `phat-hien` | home/Field | Resolve active inspect → list | `TK-02` | hub | unique | — | loading/empty/CTA | **this turn** `task_52a881f3` |
| `phat-hien-session` | `phat-hien` | List findings | FIND-L | list | unique | — | replace nav | **enqueue** (STATUS draft) |
| `phat-hien-moi` | `phat-hien-session` | Create finding | FIND-F | sheet | unique | — | FAB / moi | **enqueue** (STATUS draft) |
| `phat-hien-sua` | `phat-hien-session` | Edit finding | FIND-F | sheet | unique | — | sua route | **enqueue** (STATUS draft) |
| `phat-hien-detail` | `phat-hien-session` | Detail + SLA | FIND-D | sheet | unique | — | row press | **enqueue** (STATUS draft) |
| `phat-hien-review` | `phat-hien-session` | Journal review | review | sheet | unique | — | review route | **enqueue** (STATUS draft) |
| `tuan-kiem` | Field | Open inspect đợt | peer A | hub/list | cite | — | empty CTA | **không** overwrite |
| `web-rmms-cam-finding` | web MFE | Peer web done | phone | list | cite | — | — | **không** overwrite |
| login | shell | Guest gate | auth | sheet | shared | — | guest CTA | **không** gộp |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system · parent home/Field |
| Loading / error / empty | in-page |
| btnToInspect | deep-link peer `tuan-kiem` |
| Guest login CTA | auth peer |
| Query `?status=` forward | chrome deep-link · list peer |

**GAP-MOB-ACT-01:** không — 1 slug hub this turn.  
**GAP-MOB-ACT-02:** child list/forms = **riêng** feature STATUS · enqueue · **không** in-page FIND-*.  
**GAP-MOB-ACT-03:** peers web / tuần kiểm / session / sheets — **không** gộp.  
**GAP-MOB-ACT-07:** **không** write POST trên slug hub (POST findings = child sheets).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-act-hub-20261120a |
| status | done |
| taskId | task_52a881f3 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
