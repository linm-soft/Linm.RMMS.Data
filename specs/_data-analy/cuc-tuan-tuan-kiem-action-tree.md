# Action tree — cuc-tuan-tuan-kiem

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem` |
| owner | **this pack** route `/cuc/tuan/tuan-kiem` · Tuần kiểm (Cục) · `PatrolInspectListPage` |
| parent | `cuc-tuan` (`/cuc/tuan`) |
| twin | `hoat-dong-tuan-tuan-kiem` (`/hoat-dong/tuan/tuan-kiem`) · **same** list · reuse |
| peer | field hub `tuan-kiem` · sibling list `cuc-tuan-tuan-duong` |
| demo | **N/A** |
| kind | `list` |
| taskId | `task_5c7886be` |

BY-URL: `/cuc/tuan/tuan-kiem` → `PatrolInspectListPage` · packKind list · **cấm** typed CRUD enqueue.

## Tree

```
cuc-tuan (/cuc/tuan)                    ← hub
├── cuc-tuan-tuan-kiem                   ← owner · **this turn** · VN `/cuc/tuan/tuan-kiem`
│   ├── (picker / search / pager / empty / retry) ← cùng slug · **cấm** enqueue
│   ├── (GET sessions + findings + reviewed-journal-lines) ← bind · **cấm** enqueue
│   ├── cuc-tuan                         ← back · reuse
│   └── cuc-tuan-tuan-kiem-detail        ← finding row tap · sibling sheet · **cấm** embed
├── hoat-dong-tuan-tuan-kiem            ← twin same surface · shared_action reuse · **không** re-enqueue
├── cuc-tuan-tuan-duong                  ← sibling list tuần đường · **không** gộp
└── tuan-kiem                           ← field hub peer · cite only · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-tuan-tuan-kiem` | `cuc-tuan` | Tuần kiểm | BY-URL `/cuc/tuan/tuan-kiem` · PatrolInspectListPage | list | shared_action | twin hoat-dong | Picker+Search+List+Journal+Pager | hub · shell | **this turn** `task_5c7886be` |
| `hoat-dong-tuan-tuan-kiem` | `hoat-dong-tuan` | twin list | twin path | list | reuse | `cuc-tuan-tuan-kiem` | same BFF | same component | **không** |
| `cuc-tuan` | `cuc-tuan-tuan-kiem` | Back | nav | hub | reuse | hub | TopBar | pop | **không** |
| `cuc-tuan-tuan-kiem-detail` | `cuc-tuan-tuan-kiem` | Mở chi tiết | finding row tap | sheet | sibling | detail | ListRow | nav | **không** từ list pack (đã có slug) |
| `cuc-tuan-tuan-duong` | — | sibling | BY-URL | list | — | — | — | — | **không** từ CTA list tuần kiểm |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Session picker | local → set sessionId → GET findings + journal |
| Search + Tìm | local haystack filter · page=1 |
| Pager Trước/Sau | local page → GET findings |
| Empty / Error / Thử lại / needSession | feedback + reload |
| Journal static rows | RO bind · **không** detail nav P1 |
| Loading hint | chrome |
| GET sessions / findings / reviewed-journal-lines | bind |
| Back | chrome nav |

## Enqueue sibling

| feature | status |
|---------|--------|
| `hoat-dong-tuan-tuan-kiem` / hub / detail | twin / đã có slug · **cấm** re-enqueue · **cấm** start (`GAP-MOB-ACT-06`) |
| `cuc-tuan-tuan-duong` | sibling · **không** từ CTA tuần kiểm |
| invent export / CRUD form / mở đợt | **không** enqueue P1 |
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
| generatedAt | 2026-11-19T02:05:54.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-kiem-action-tree-20261119 |
| taskId | `task_5c7886be` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
