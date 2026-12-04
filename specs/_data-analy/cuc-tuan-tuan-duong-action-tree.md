# Action tree — cuc-tuan-tuan-duong

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong` |
| owner | **this pack** route `/cuc/tuan/tuan-duong` · Tuần đường (Cục) · `PatrolRoadListPage` |
| parent | `cuc-tuan` (`/cuc/tuan`) |
| twin | `hoat-dong-tuan-tuan-duong` (`/hoat-dong/tuan/tuan-duong`) · **same** list · reuse |
| peer | `patrol-history` (field history · same GET sessions) |
| demo | **N/A** |
| kind | `list` |
| taskId | `task_dd1d8417` |

BY-URL: `/cuc/tuan/tuan-duong` → `PatrolRoadListPage` · packKind list · **cấm** typed CRUD enqueue.

## Tree

```
cuc-tuan (/cuc/tuan)                    ← hub
├── cuc-tuan-tuan-duong                 ← owner · **this turn** · VN `/cuc/tuan/tuan-duong`
│   ├── (search / pager / empty / retry) ← cùng slug · **cấm** enqueue
│   ├── (GET patrol/sessions)           ← bind · **cấm** enqueue
│   ├── cuc-tuan                         ← back · reuse
│   └── cuc-tuan-tuan-duong-detail      ← row tap · sibling sheet · **cấm** embed
├── hoat-dong-tuan-tuan-duong           ← twin same surface · shared_action reuse · **không** re-enqueue
├── cuc-tuan-tuan-kiem                  ← sibling list tuần kiểm · **không** gộp
└── patrol-history                      ← field peer · cite / reuse API only
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tuan-tuan-duong` | `cuc-tuan` | Tuần đường | BY-URL `/cuc/tuan/tuan-duong` · PatrolRoadListPage | list | shared_action | twin hoat-dong | Search+List+Pager | hub · shell | **this turn** `task_dd1d8417` |
| `hoat-dong-tuan-tuan-duong` | `hoat-dong-tuan` | twin list | twin path | list | reuse | `cuc-tuan-tuan-duong` | same BFF | same component | **không** |
| `cuc-tuan` | `cuc-tuan-tuan-duong` | Back | nav | hub | reuse | hub | TopBar | pop | **không** |
| `cuc-tuan-tuan-duong-detail` | `cuc-tuan-tuan-duong` | Mở chi tiết | row tap | sheet | sibling | detail | ListRow | nav | **không** từ list pack (đã có slug) |
| `cuc-tuan-tuan-kiem` | — | sibling | BY-URL | list | — | — | — | — | **không** từ CTA list tuần đường |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Search + Tìm | local → GET query |
| Pager Trước/Sau | local page → GET |
| Empty / Error / Thử lại | feedback + reload |
| Loading hint | chrome |
| GET patrol/sessions | bind |
| Back | chrome nav |

## Enqueue sibling

| feature | status |
|---------|--------|
| `hoat-dong-tuan-tuan-duong` / hub / detail | twin / đã có slug · **cấm** re-enqueue · **cấm** start (`GAP-MOB-ACT-06`) |
| `cuc-tuan-tuan-kiem` | sibling · **không** từ CTA tuần đường |
| invent export / CRUD form | **không** enqueue P1 |
| new unique | **none** |

**GAP-MOB-ACT-01..07:** 1 slug list owner · không gộp twin · không enqueue chrome/GET · không start sibling.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-duong-action-tree-20261118 |
| taskId | `task_dd1d8417` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
