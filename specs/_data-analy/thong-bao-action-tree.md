# Action tree — thong-bao (verify web OpsInboxPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `OpsInboxPage.tsx`  
Verify zone `OP-02` — **không** bịa nút.

```
trang-chu / shell            ← parent Home bell / tab · **không** implement turn này
└── thong-bao                ← kind=list · /thong-bao · OP-02 · **this turn**
    ├── back → shell/home    ← nav parent · shared_kit · **không** enqueue
    ├── guest → trang-chu    ← CTA đăng nhập · nav · **không** enqueue
    ├── reload               ← GET notification/inbox · in-page · **không** enqueue
    └── row mark-read        ← unread tap · POST …/mark-read · in-page · **không** enqueue
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `thong-bao` | shell / `trang-chu` | List thông báo + mark-read | `OP-02`/`OP-03` | list | unique | same API as peer `ops` | `.row` / reload / guest | **this turn** `task_bc71b6e4` |
| `trang-chu` | — | Home bell / overview | HomePage | hub | unique | — | overview | **không** (đã có) |
| `ops` | me | Legacy P1 `#sc-ops` | `/ops` | list | peer | same inbox API | — | **không** · **cấm** overwrite |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / LargeTitle |
| Header reload | in-page GET |
| Guest gate + login CTA | session · nav home |
| Loading / empty / error | in-page state |
| Unread row tap | POST mark-read in-page |
| Read row | disabled · no nav detail |

**GAP-MOB-ACT-01:** không. 1 slug list.  
**GAP-MOB-ACT-02:** không child form/detail trên web phone — **cấm** invent sibling detail.  
**GAP-MOB-ACT-03:** peer `ops` đã done — reuse API cite · **không** enqueue overwrite.  
**GAP-MOB-ACT-07:** list + mark-read write only — **cấm** create/edit/delete trên slug.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T09:52:18.000Z |
| versionGate | ok |
| contentHash | sha256:thong-bao-analy-20261119 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
