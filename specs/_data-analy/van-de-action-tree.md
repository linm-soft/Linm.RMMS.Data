# Action tree — van-de (verify web IncidentListPage + BY-URL)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `IncidentListPage.tsx`  
Verify zone `INC-L` — **không** bịa nút.

```
trang-chu / shell tab          ← parent Home tile / Incident tab · **không** implement turn này
└── van-de                     ← kind=list · /van-de · INC-L · **this turn**
    ├── back → shell/home      ← nav parent · shared_kit · **không** enqueue
    ├── filter sheet/chips     ← GET incident/incidents · in-page · **không** enqueue
    ├── segment map            ← embed Gis · peer ban-do · shared_action · **không** overwrite
    ├── FAB / banner → moi     ← nav · enqueue sibling van-de-moi
    ├── checklist header       ← nav · enqueue sibling van-de-checklist
    ├── card / detail icon     ← nav · enqueue sibling van-de-detail
    ├── chat icon              ← nav · enqueue sibling van-de-trao-doi
    ├── assign icon            ← nav cong-viec?mode=assign · peer · **không** enqueue overwrite
    └── sessionId row          ← nav phat-hien · peer tuan-kiem · **không** enqueue overwrite
```

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `van-de` | shell / `trang-chu` | List vấn đề + filter + cards | `INC-L` | list | unique | Incident GET | cards / sheet / chips / FAB | **this turn** `task_ad71cb31` |
| `van-de-moi` | `van-de` | Ghi sự cố | `/van-de/moi` | sheet | sibling | POST incidents | FAB/banner | **enqueue** (sau) |
| `van-de-detail` | `van-de` | Chi tiết | `/van-de/:id` | sheet | sibling | GET by id | card/detail icon | **enqueue** (sau) |
| `van-de-checklist` | `van-de` | Mẫu kiểm tra | `/van-de/checklist` | sheet | sibling | checklist API | header | **enqueue** (sau) |
| `van-de-trao-doi` | `van-de` | Trao đổi | `/van-de/trao-doi` | sheet | sibling | messages | chat icon | **enqueue** (sau) |
| `ban-do` | — | Gis embed | `/ban-do` | map | peer | gis+incident | segment map | **không** overwrite |
| `cong-viec` | — | Giao việc | `/cong-viec` | — | peer | assign mode | assign icon | **không** overwrite |
| `incident-list` | — | Legacy CTX | peer | list | peer | same API | — | **không** overwrite |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Nav back | system / LargeTitle |
| Filter sheet / chips / org band / Today / Apply | in-page GET refetch |
| Segment list | in-page |
| Loading / empty / error / offline | in-page state |
| Phone tel: | system dial · stopPropagation |
| Card map icon | setSegment('map') in-page |

**GAP-MOB-ACT-01:** không — 1 slug list this turn.  
**GAP-MOB-ACT-02:** siblings create/detail/checklist/chat = **enqueue** riêng · **cấm** gộp implement.  
**GAP-MOB-ACT-03:** peers ban-do / cong-viec / incident-list — reuse cite · **không** overwrite.  
**GAP-MOB-ACT-07:** list RO + filter only — **cấm** create/edit/delete/close trên slug.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:24:54.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-analy-20261119 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
