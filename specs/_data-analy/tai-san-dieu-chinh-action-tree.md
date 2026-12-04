# Action tree — tai-san-dieu-chinh

| | |
|---|---|
| feature | `tai-san-dieu-chinh` |
| owner | **this pack** · Bớt hoặc sửa tài sản · `#sc-tai-san-dieu-chinh` · `AssetAdjustPage` |
| parent | `tai-san` (hub tile adjust) |
| web | `AssetAdjustPage.tsx` · route `/tai-san/dieu-chinh` |
| kind | `list` |
| taskId | `task_d77828c2` |

## Tree

```
tai-san
└── tai-san-dieu-chinh              ← hub tile adjust · owner · this turn
    ├── (auth gate / login home)    ← cùng slug chrome · **cấm** enqueue
    ├── (search AA-03 / GET list)   ← controlHint / real-data · **cấm** enqueue
    ├── (pager / empty / retry)     ← cùng slug · **cấm** enqueue
    ├── (Bớt modal AA-08 + DELETE)  ← cùng slug submit · **cấm** enqueue
    └── tai-san-danh-sach           ← Sửa AA-07 · reuse · **không** start
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san-dieu-chinh` | `tai-san` | Hub tile → adjust list | `/tai-san/dieu-chinh` · `tai-san-dieu-chinh` | list | unique | — | `AssetHubPage` · `ASSET_ADJUST_BASE` | hub `tai-san` | **this turn** `task_d77828c2` |
| `tai-san-danh-sach` | — | Sửa AA-07 | `/tai-san/danh-sach?id=` | list | reuse | `tai-san-danh-sach` (URL-MAP done) | `paths.peerDetail` | row Sửa | **không** (reuse) |
| `tai-san` | — | stay hub | after back | hub | reuse | `tai-san` (URL-MAP) | — | nav back | **không** |
| `asset-adjust` | `asset-hub` | peer mobile P1 | `#sc-asset-adjust` | sheet/screen | peer cite | — | CTX peer | — | **không** (không overwrite) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Search debounce | filter cùng slug · không màn mới |
| List GET / pager | display · không route mới |
| Empty / error / retry | cùng slug behavior |
| Auth redirect | chrome · không feature mới |
| Back | pop hub |
| Modal open / Hủy | chrome confirm |
| Bớt confirm DELETE | submit cùng slug + BFF · **không** feature riêng |
| Toast ok / err | feedback |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| — | — | **none** — Sửa = reuse `tai-san-danh-sach` · DELETE = cùng slug |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Invent FAB + / Create | không có trên page · GAP-MOB-ACT-07 |
| PUT road-assets | typed CRUD OUT · GAP-MOB-ACT-07 |
| Separate DELETE submit feature | cùng slug modal · GAP-MOB-ACT-07 |
| `tai-san-thu-thap` / AI / list RO owner | khác URL-MAP · không enqueue từ page này |
| Auto-start `tai-san-danh-sach` | GAP-MOB-ACT-06 · reuse only |
| Re-run `asset-adjust` P1 pack | peer cite · **không** overwrite |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** không sibling mới cần stamp.  
**GAP-MOB-ACT-04:** reuse `tai-san-danh-sach` / `tai-san` stamped.  
**GAP-MOB-ACT-07:** không enqueue DELETE submit / PUT form.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T15:36:23.000Z` |
| contentHash | sha256:tsdc-at-20261119a |
| versionGate | ok |
| taskId | `task_d77828c2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
