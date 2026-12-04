# Action tree — toi-gop-y (verify web FeedbackListPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `FeedbackListPage.tsx`  
Verify zone `FEEDBACK-LIST` — **không** bịa nút.

```
toi                              ← parent shell · #meFeedback nav · **không** implement turn này
└── toi-gop-y                    ← kind=list · /toi/gop-y · FEEDBACK-LIST · **this turn**
    ├── back → toi               ← nav parent · shared_kit · **không** enqueue
    ├── filter status            ← chips → GET integration/feedbacks?status= · in-page · **không** enqueue
    ├── refresh list             ← GET · in-page · **không** enqueue
    ├── new → toi-gop-y-moi      ← CTA «Gửi góp ý mới» · sibling sheet · enqueue riêng
    └── row → toi-gop-y-detail   ← card tap · sibling sheet · enqueue riêng
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-gop-y` | `toi` | List góp ý hệ thống | `FEEDBACK-LIST` | list | unique | — | `.card` / chips / `.btn` | **this turn** `task_8119d3d2` |
| `toi` | — | Back / parent | `#meFeedback` source | shell | unique | — | nav | **không** (đã có) |
| `toi-gop-y-moi` | `toi-gop-y` | Gửi góp ý mới | `/toi/gop-y/moi` | sheet | unique | — | CTA | **không** (STATUS draft · queue riêng) |
| `toi-gop-y-detail` | `toi-gop-y` | Chi tiết góp ý | `/toi/gop-y/:id` | sheet | unique | — | card | **không** (STATUS draft · queue riêng) |
| `feedback` | `me` | P1 sheet Me | `#sc-feedback` | sheet | peer | — | — | **không** · **cấm** overwrite |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / LargeTitle |
| Status chips | in-page filter · GET query |
| Loading / empty / error | in-page state |
| Card press | nav sibling detail |
| Primary CTA mới | nav sibling moi |

**GAP-MOB-ACT-01:** không. 1 slug list.  
**GAP-MOB-ACT-02:** child form/detail = sibling features đã map URL-MAP — **không** gộp implement.  
**GAP-MOB-ACT-03:** sibling `toi-gop-y-moi` / `toi-gop-y-detail` đã có STATUS — enqueue pipeline riêng, không trong task này.  
**GAP-MOB-ACT-07:** list RO + filter — **không** write API trên slug.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:12:21.000Z |
| versionGate | ok |
| contentHash | sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
