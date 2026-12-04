# Action tree — tai-san-danh-sach

| | |
|---|---|
| feature | `tai-san-danh-sach` |
| owner | **this pack** · Danh sách tài sản · `#sc-tai-san-danh-sach` · `AssetListPage` |
| parent | `tai-san` (hub tileList) |
| web | `AssetListPage.tsx` · route `/tai-san/danh-sach` |
| kind | `list` |
| taskId | `task_cd6e49e5` |

## Tree

```
tai-san
└── tai-san-danh-sach                 ← hub tile «Danh sách» · owner · this turn
    ├── (auth gate / login home)     ← cùng slug chrome · **cấm** enqueue
    ├── (search AL-03 / GET list)    ← controlHint / real-data · **cấm** enqueue
    ├── (pager / empty / retry)      ← cùng slug · **cấm** enqueue
    ├── (detail ?id= AL-11..13)      ← same-slug RO · **cấm** enqueue sheet
    └── ban-do                       ← pin AL-12 · reuse · **không** enqueue new
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san-danh-sach` | `tai-san` | Hub tileList → list | `/tai-san/danh-sach` · `tai-san-danh-sach` | list | unique | — | `AssetHubPage` tileList · `ASSET_LIST_BASE` | hub `tai-san` | **this turn** `task_cd6e49e5` |
| `ban-do` | — | Pin map AL-12 | `/ban-do?focus={id}` | map | reuse | `ban-do` (URL-MAP done) | `paths.gisFocus` | detail pin | **không** (reuse) |
| `tai-san` | — | stay hub | after back | hub | reuse | `tai-san` (URL-MAP) | — | nav back | **không** |
| `tai-san-ket-cau` | `tai-san` | deep-link `?type=` | optional entry | list | reuse | peer | query passthrough | type filter entry | **không** (peer) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Search debounce | filter cùng slug · không màn mới |
| List GET / pager | display · không route mới |
| Detail `?id=` | same-slug RO · không feature sheet riêng |
| Empty / error / retry | cùng slug behavior |
| Auth redirect | chrome · không feature mới |
| Back list / detail | pop hub / clear id |
| type/zone query | deep-link passthrough · không màn mới |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| — | — | **none** — detail same-slug · pin = reuse `ban-do` |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Invent FAB + / Create | không có trên page · GAP-MOB-ACT-07 |
| POST/PUT/DELETE road-assets | submit/API · owner khác · GAP-MOB-ACT-07 |
| `tai-san-thu-thap` / AI / adjust | khác URL-MAP · không cite từ page này như enqueue |
| Separate detail sheet feature | same-slug `?id=` · GAP-MOB-ACT-07 |
| Auto-start sibling | GAP-MOB-ACT-06 |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** không sibling mới cần stamp.  
**GAP-MOB-ACT-04:** reuse `ban-do` / `tai-san` stamped.  
**GAP-MOB-ACT-07:** không enqueue submit / detail sheet.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:43:02.000Z |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| versionGate | ok |
| taskId | `task_cd6e49e5` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
