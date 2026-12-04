# Action tree — toi-cap-nhat (verify web UpdateInfoPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `UpdateInfoPage.tsx`  
Verify zone `ME-INFO` — **không** bịa nút.

```
toi                              ← parent shell · #meInfo nav · **không** implement turn này
└── toi-cap-nhat                 ← kind=sheet · /toi/cap-nhat · ME-INFO · **this turn**
    ├── back → toi               ← nav parent · dirty → leave confirm · **không** enqueue
    ├── hydrate profile          ← GET auth/profile · **không** enqueue
    ├── validate local           ← name / email · **không** enqueue
    └── submit update-info       ← PUT auth/profile + PUT integration/users/me/profile · toast → replace /toi
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-cap-nhat` | `toi` | Sheet cập nhật thông tin | `ME-INFO` | sheet | unique | — | TextField / `.btn` | **this turn** `task_550397d8` |
| `toi` | — | Back / parent | `#meInfo` source | shell | unique | — | nav | **không** (đã có) |
| `me-profile` | `me` | Peer form profile | `#sc-me-profile` | sheet | peer | — | — | **không** · **cấm** overwrite |
| `toi-doi-mat-khau` | `toi` | Sibling đổi MK | `ME-PASSWORD` | sheet | sibling | — | — | **không** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / TopBar · dirty leave |
| Text fields | local edit after hydrate |
| Primary submit | intentional dual PUT |
| Toast / formError | `LinmToast` / error text |
| Leave confirm | kit confirm · **cấm** raw alert |

**GAP-MOB-ACT-01:** không. 1 slug sheet.  
**GAP-MOB-ACT-02:** không child form.  
**GAP-MOB-ACT-03:** không sibling mới từ page (chỉ back).  
**GAP-MOB-ACT-07:** submit = intentional write · **không** enqueue CRUD typed.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:41:28.000Z |
| versionGate | ok |
| contentHash | sha256:tcn-action-20261119a |
| status | done |
| taskId | `task_550397d8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
