# Action tree — toi-thiet-bi (verify web MyDevicesPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `MyDevicesPage.tsx`  
Verify zone `ME-DEVICES` — **không** bịa nút.

```
toi                              ← parent shell · #meDevices nav · **không** implement turn này
└── toi-thiet-bi                 ← kind=list · /toi/thiet-bi · ME-DEVICES · **this turn**
    ├── back → toi               ← nav parent · shared_kit · **không** enqueue
    ├── refresh list             ← GET auth/sessions · in-page · **không** enqueue
    └── revoke-device            ← confirm → POST auth/sessions/{deviceId}/revoke
        └── if isCurrent         ← reuse=login-logout (clear local) · **không** enqueue
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-thiet-bi` | `toi` | List thiết bị đăng nhập | `ME-DEVICES` | list | unique | — | `.card` / `LinmListRow` | **this turn** `task_337b2388` |
| `toi` | — | Back / parent | `#meDevices` source | shell | unique | — | nav | **không** (đã có / sibling) |
| `login-logout` | `toi-thiet-bi` | Clear sau revoke current | `endThisBrowser` | shell | shared_action | `login-logout` | clear tokens | **không** (reuse) |
| `revoke-all` | — | — | **không** trên web | — | — | — | — | **không** (**GAP-F-TTB-02**) |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / LargeTitle |
| Loading / empty / error meta | in-page state |
| Confirm revoke | kit confirm · action = POST revoke |
| Toast success/fail | `LinmToast` |
| Current badge | `LinmBadge` / caption |

**GAP-MOB-ACT-01:** không. 1 slug list.  
**GAP-MOB-ACT-02:** không. Không child form.  
**GAP-MOB-ACT-03:** không sibling mới từ page (chỉ back + reuse logout).  
**GAP-MOB-ACT-07:** revoke = intentional write · **không** enqueue CRUD form.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:13:35.000Z |
| versionGate | ok |
| contentHash | sha256:be97e9dd115552c9d337cdd9d2b0265a21417469eb69143f95f7b705a3cd345a |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
