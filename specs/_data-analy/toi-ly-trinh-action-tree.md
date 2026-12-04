# Action tree — toi-ly-trinh (verify web MyChainagePage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `MyChainagePage.tsx`  
Verify zone `ME-CHAINAGE` — **không** bịa nút.

```
toi                              ← parent shell · #meChainage nav · **không** implement turn này
└── toi-ly-trinh                 ← kind=sheet · /toi/ly-trinh · ME-CHAINAGE · **this turn**
    ├── back → toi               ← nav parent · shared_kit · **không** enqueue
    ├── refresh profile          ← GET auth/profile · in-page · **không** enqueue
    └── update-chainage          ← PrimaryButton → xac-nhan-tuyen?cap-nhat=1
        └── xac-nhan-tuyen       ← sibling sheet · POST route-confirm · **enqueue riêng** (pending)
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `toi-ly-trinh` | `toi` | Sheet lý trình RO + CTA | `ME-CHAINAGE` | sheet | unique | — | `.card` / `.btn` | **this turn** `task_062afa92` |
| `toi` | — | Back / parent | `#meChainage` source | shell | unique | — | nav | **không** (đã có / sibling) |
| `xac-nhan-tuyen` | `toi-ly-trinh` | Cập nhật lý trình | `data-field=chainage.update` | sheet | shared_action | — | PrimaryButton | **pending_confirm** (slug riêng · **không** gộp) |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / LargeTitle |
| Section titles | static copy |
| Empty / error meta | in-page state |
| Toast fail load | `LinmToast` |
| Span format | shared util · **không** surface riêng |

**GAP-MOB-ACT-01:** không. 1 slug sheet.  
**GAP-MOB-ACT-02:** không child form trên slug — CTA = sibling.  
**GAP-MOB-ACT-03:** sibling `xac-nhan-tuyen` đã có STATUS draft — **không** enqueue trùng trong turn analy này; PO note dep.  
**GAP-MOB-ACT-07:** **không** write trên slug · CTA nav only.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:43:00.000Z |
| versionGate | ok |
| contentHash | sha256:tlt-act-20261119a |
| status | done |
| taskId | task_062afa92 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
