# Action tree — toi-gop-y-moi (verify web FeedbackFormPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `FeedbackFormPage.tsx`  
Verify zone `FEEDBACK-FORM` — **không** bịa nút.

```
toi-gop-y                        ← parent list · CTA «Gửi góp ý mới» · **không** implement turn này
└── toi-gop-y-moi                ← kind=sheet · /toi/gop-y/moi · FEEDBACK-FORM · **this turn**
    ├── back → toi-gop-y         ← nav parent · dirty → leave confirm · **không** enqueue
    ├── pick/upload images       ← files init/PUT · in-page · **không** enqueue
    ├── pin on preview           ← local nx/ny · in-page · **không** enqueue
    ├── validate screen+body     ← local · **không** enqueue
    ├── commit attachments       ← POST files/commit · in-flow · **không** enqueue
    ├── submit create            ← POST integration/feedbacks · toast
    ├── pin marks (optional)     ← POST incident/image-marks · soft-fail · **không** enqueue
    └── success nav              ← replace → toi-gop-y-detail /:id · hoặc toi-gop-y
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-gop-y-moi` | `toi-gop-y` | Sheet gửi góp ý mới | `FEEDBACK-FORM` | sheet | unique | `mobile-bff-file` · pin overlay | TextField / upload / `.btn` | **this turn** `task_63f76500` |
| `toi-gop-y` | `toi` | Back / parent list | CTA source | list | unique | — | nav | **không** (đã có) |
| `toi-gop-y-detail` | `toi-gop-y` | Success target | `/toi/gop-y/:id` | sheet | sibling | — | nav after create | **không** (STATUS/queue riêng) |
| `feedback` | `me` | P1 sheet Me | `#sc-feedback` | sheet | peer | — | — | **không** · **cấm** overwrite |
| `mobile-bff-file` | — | File lifecycle reuse | purpose host | kit | reuse | init/PUT/commit | — | **không** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / TopBar · dirty leave |
| Image upload / retry / remove | in-page File kit |
| Pin tap overlay | local · marks after create |
| Primary submit | intentional write POST |
| Toast / formError | `LinmToast` / error text |
| Leave confirm | kit confirm · **cấm** raw alert |

**GAP-MOB-ACT-01:** không. 1 slug sheet.  
**GAP-MOB-ACT-02:** không child form trong page — detail = sibling nav sau success.  
**GAP-MOB-ACT-03:** sibling `toi-gop-y` / `toi-gop-y-detail` đã map URL-MAP — **không** gộp implement.  
**GAP-MOB-ACT-07:** submit = intentional write · **không** enqueue typed CRUD Kind A–G.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T12:29:18.000Z |
| versionGate | ok |
| contentHash | sha256:tgym-action-20261119a |
| status | done |
| taskId | `task_63f76500` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
