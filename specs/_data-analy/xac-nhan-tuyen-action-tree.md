# Action tree — xac-nhan-tuyen (verify web RouteConfirmPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `RouteConfirmPage.tsx`  
Verify zone `ROUTE-CONFIRM` — **không** bịa nút.

```
web-rmms-shell / trang-chu       ← parent shell · needsRouteConfirm gate · **không** implement turn này
└── xac-nhan-tuyen               ← kind=sheet · /xac-nhan-tuyen · ROUTE-CONFIRM · **this turn**
    ├── back → trang-chu         ← !updating · hide tab bar · **không** enqueue
    ├── back → toi-ly-trinh      ← updating?cap-nhat=1 · **không** enqueue
    ├── hydrate profile          ← GET auth/profile · in-page · **không** enqueue
    ├── search route             ← GET road-routes/search · shared kit · **không** enqueue
    ├── add / remove row         ← local · **không** enqueue
    ├── locate (optional)        ← device GPS · shared kit · **không** enqueue
    └── confirm                  ← PrimaryButton → POST route-confirm → nav success
        └── toi-ly-trinh         ← sibling RO · **enqueue riêng** (đã có / refresh after)
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `xac-nhan-tuyen` | shell / `toi-ly-trinh` | Sheet confirm write | `ROUTE-CONFIRM` | sheet | unique | — | `.save` / chainage | **this turn** `task_2831f496` |
| shell / `trang-chu` | — | Gate entry / success nav | `needsRouteConfirm` | shell/hub | unique | — | nav | **không** (đã có) |
| `toi-ly-trinh` | `toi` | RO + CTA vào đây | `ME-CHAINAGE` | sheet | shared_action | — | CTA update | **không** gộp (đã pack · DEP-XNT close) |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / LargeTitle |
| Lead / hint | static + derived |
| Checkbox manager | in-page state |
| Thêm / Xóa tuyến | in-page list mutate |
| Route search / km / locate | shared `RouteChainage` kit |
| Inline validation / save error | in-page · `LinmToast` optional |
| Hide tab bar | shell chrome on this route |

**GAP-MOB-ACT-01:** không. 1 slug sheet.  
**GAP-MOB-ACT-02:** không child form slug — multi-row **in-page**.  
**GAP-MOB-ACT-03:** sibling `toi-ly-trinh` đã enqueue/pack — **không** gộp.  
**GAP-MOB-ACT-07:** **có** write POST route-confirm trên slug này (đúng URL-MAP).

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:16:52.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-act-20261119a |
| status | done |
| taskId | task_2831f496 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
