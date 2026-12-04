# Action tree — toi-gop-y-detail (verify web FeedbackDetailPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `FeedbackDetailPage.tsx`  
Verify zone `FEEDBACK-DETAIL` — **không** bịa nút.

```
toi-gop-y                        ← parent list · row tap · **không** implement turn này
└── toi-gop-y-detail             ← kind=sheet · /toi/gop-y/:id · FEEDBACK-DETAIL · **this turn**
    ├── back → toi-gop-y         ← nav parent · **không** enqueue
    ├── load detail              ← GET integration/feedbacks/{id} · **không** enqueue
    ├── load media + pins        ← files commit/object · GET incident/image-marks · **không** enqueue
    ├── timeline toggle          ← local · **không** enqueue
    ├── copy (admin)             ← clipboard local · toast · **không** enqueue
    ├── reject (admin)           ← POST …/{id}/status rejected · **không** enqueue sibling
    ├── confirm (admin)          ← form + POST status=confirmed · **không** enqueue
    ├── next doing (admin)       ← POST status=doing · **không** enqueue
    ├── reply / done (admin)     ← commit reply media + POST status=done · **không** enqueue
    └── (OUT) list / create / PUT/DELETE / export
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-gop-y-detail` | `toi-gop-y` | Sheet chi tiết góp ý | `FEEDBACK-DETAIL` | sheet | unique | `mobile-bff-file` · pin read | read / badge / admin CTAs | **this turn** `task_c032ddbd` |
| `toi-gop-y` | `toi` | Parent list | row source | list | unique | — | nav | **không** (đã có) |
| `toi-gop-y-moi` | `toi-gop-y` | Create / success source | `/toi/gop-y/moi` | sheet | sibling | — | nav | **không** (đã có) |
| `feedback` | `me` | P1 sheet Me | `#sc-feedback` | sheet | peer | — | — | **không** · **cấm** overwrite |
| `mobile-bff-file` | — | File lifecycle reuse | purpose host | kit | reuse | init/PUT/commit/object | — | **không** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / TopBar |
| Media gallery + pin read | in-page File + marks GET |
| Timeline toggle | local expand |
| Copy / toast | local clipboard |
| Status / confirm / reply CTAs | intentional write POST status · **admin only** |
| Error text | error / toast kit · **cấm** raw alert |

**GAP-MOB-ACT-01:** không. 1 slug sheet.  
**GAP-MOB-ACT-02:** không child form enqueue — confirm/reply = in-page admin forms.  
**GAP-MOB-ACT-03:** sibling `toi-gop-y` / `toi-gop-y-moi` đã map — **không** gộp implement.  
**GAP-MOB-ACT-07:** status/reply = intentional write · **không** enqueue typed CRUD Kind A–G.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T14:20:56.000Z |
| versionGate | ok |
| contentHash | sha256:tgyd-action-20261119a |
| status | done |
| taskId | `task_c032ddbd` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
