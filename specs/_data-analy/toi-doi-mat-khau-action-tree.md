# Action tree — toi-doi-mat-khau (verify web ChangePasswordPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `ChangePasswordPage.tsx`  
Verify zone `ME-PASSWORD` — **không** bịa nút.

```
toi                              ← parent shell · #mePassword nav · **không** implement turn này
└── toi-doi-mat-khau             ← kind=sheet · /toi/doi-mat-khau · ME-PASSWORD · **this turn**
    ├── back → toi               ← nav parent · dirty → leave confirm · **không** enqueue
    ├── toggle show/hide         ← local · **không** enqueue
    ├── validate rules           ← local length/digit/match · **không** enqueue
    └── submit change-password   ← POST auth/change-password · toast → replace /toi
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-doi-mat-khau` | `toi` | Sheet đổi mật khẩu | `ME-PASSWORD` | sheet | unique | — | SecureField / `.btn` / rules | **this turn** `task_301d897c` |
| `toi` | — | Back / parent | `#mePassword` source | shell | unique | — | nav | **không** (đã có) |
| `me-profile` | `me` | Peer section pwd | `#sc-me-profile` | sheet | peer | — | — | **không** · **cấm** overwrite |
| `login-forgot` | login | Forgot/reset | — | sheet | peer | — | — | **không** |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / TopBar · dirty leave |
| Show/hide password | local trail |
| Rule list | local validation |
| Primary submit | intentional write POST |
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
| generatedAt | 2026-11-19T08:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:tdmk-action-20261119a |
| status | done |
| taskId | `task_301d897c` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
