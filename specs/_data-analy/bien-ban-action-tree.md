# Action tree — bien-ban (verify web BienBanListPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `BienBanListPage.tsx`  
Verify zone `BB-01` / `BB-07` — **không** bịa nút.

```
home / Field                     ← parent entry · **không** implement turn này
└── bien-ban                     ← kind=list · /bien-ban · BB-01 · **this turn**
    ├── guest → login            ← CTA Đăng nhập · peer auth · **không** enqueue
    ├── search debounce          ← GET petitions?kind=hanh-lang&search= · in-page · **không** enqueue
    ├── btnCreateTd              ← → /bien-ban/td/new · peer sheet
    │   └── bien-ban-td-new      ← enqueue riêng · **không** gộp form
    ├── btnCreateTk              ← → /bien-ban/tk/new · peer sheet
    │   └── bien-ban-tk-new      ← enqueue riêng · **không** gộp form
    └── row press                ← → /bien-ban/:id · peer sheet
        └── bien-ban-detail      ← enqueue riêng · **không** gộp detail
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `bien-ban` | home/Field | List petitions hanh-lang | `BB-01` | list | unique | — | cards / search / pills | **this turn** `task_9c1c605a` |
| `bien-ban-td-new` | `bien-ban` | Create từ journal | `BB-02` | sheet | unique | — | btnCreateTd | **enqueue** (STATUS draft) |
| `bien-ban-tk-new` | `bien-ban` | Create từ finding | `BB-03` | sheet | unique | — | btnCreateTk | **enqueue** (STATUS draft) |
| `bien-ban-detail` | `bien-ban` | Detail RO | `BB-04` | sheet | unique | — | list.card | **enqueue** (STATUS draft) |
| `web-rmms-bien-ban` | web MFE | Peer web done | phone | list | cite | — | — | **không** overwrite |
| login | shell | Guest gate | auth | sheet | shared | — | guest CTA | **không** gộp |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system · parent home/Field |
| Search field | in-page GET debounce |
| Loading / error / empty | in-page |
| Status chip on card | display RO |
| Guest login CTA | auth peer |

**GAP-MOB-ACT-01:** không — 1 slug list this turn.  
**GAP-MOB-ACT-02:** child create/detail = **riêng** feature STATUS · enqueue · **không** in-page form.  
**GAP-MOB-ACT-03:** peers web / TD / TK / detail — **không** gộp.  
**GAP-MOB-ACT-07:** **không** write POST trên slug list (POST = child create).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:26:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-act-list-20261119a |
| status | done |
| taskId | task_9c1c605a |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
