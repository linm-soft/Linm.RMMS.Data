# Action tree — hoat-dong (Hub hoạt động)

| | |
|---|---|
| feature | `hoat-dong` |
| owner | **this pack** · Staff hub · `#sc-hoat-dong` · `LAY-HUB` |
| parent | shell / `trang-chu` / deep-link `/hoat-dong` |
| web | `ActivityHomePage.tsx` · route `/hoat-dong` |
| demo | N/A · zone `LAY-HUB` · Design dual proto pending |
| kind | **`hub`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_b7ee0c01` |
| generatedAt | 2026-11-20T04:38:00.000Z |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Open hub | web `/hoat-dong` live | Native owner slug `hoat-dong` · same 6 rows |
| API | none | giữ none · **cấm** invent |
| Asset row | không trên HUB array | giữ OUT · GAP-LAY-HUB-7 |
| Auth | guest → login next `/cuc/dbvn` | parity native |
| Sibling hubs | URL-MAP yes | enqueue pending_confirm · **cấm** auto start |

## Tree

```
trang-chu / shell / cuc-dbvn
└── hoat-dong                      ← kind=hub · LAY-HUB · owner · **this turn**
    ├── hoat-dong-ke-hoach         ← row plan · enqueue pending_confirm
    ├── hoat-dong-tuan             ← row patrol · enqueue pending_confirm
    ├── hoat-dong-nghiem-thu       ← row accept · enqueue pending_confirm
    ├── hoat-dong-thien-tai        ← row storm · enqueue pending_confirm
    ├── hoat-dong-atgt             ← row safety · enqueue pending_confirm
    ├── hoat-dong-bao-cao          ← row report · enqueue pending_confirm
    ├── hoat-dong-tai-san          ← OUT root · GAP-LAY-HUB-7 · **không** enqueue từ root HUB
    ├── dang-nhap                  ← auth gate · reuse · **không** enqueue
    └── (hero / shell-tabs)        ← shared_kit · **cấm** enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `hoat-dong` | shell | Staff hub | `/hoat-dong` · `LAY-HUB` | hub | shared_action owner | — | hero + 6 HubRow | entry | **this turn** `task_b7ee0c01` |
| `hoat-dong-ke-hoach` | `hoat-dong` | Row plan | `activityPaths.plan` | hub | unique | — | `#row-plan` · cal | hub rows | **pending_confirm** |
| `hoat-dong-tuan` | `hoat-dong` | Row patrol | `activityPaths.patrol` | hub | unique | — | `#row-patrol` · tools | hub rows | **pending_confirm** |
| `hoat-dong-nghiem-thu` | `hoat-dong` | Row accept | `activityPaths.accept` | hub | unique | — | `#row-accept` · tasks | hub rows | **pending_confirm** |
| `hoat-dong-thien-tai` | `hoat-dong` | Row storm | `activityPaths.storm` | hub | unique | — | `#row-storm` · cloud | hub rows | **pending_confirm** |
| `hoat-dong-atgt` | `hoat-dong` | Row safety | `activityPaths.safety` | hub | unique | — | `#row-safety` · shield | hub rows | **pending_confirm** |
| `hoat-dong-bao-cao` | `hoat-dong` | Row report | `activityPaths.report` | hub | unique | — | `#row-report` · chart | hub rows | **pending_confirm** |
| `hoat-dong-tai-san` | paths only | OUT root | `activityPaths.asset` | hub | peer OUT | — | — | **không** trên HUB | **không** từ root |
| `dang-nhap` | — | Auth gate | next=`/cuc/dbvn` | sheet | reuse | `dang-nhap` | — | guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Hero photo | display chrome |
| Row chevron / icons | chrome |
| ShellTabBar / title 2 dòng | `shared_kit` shell |
| Guest redirect | auth reuse |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `hoat-dong-ke-hoach` | pending_confirm | URL-MAP hub · **cấm** start trong role này |
| `hoat-dong-tuan` | pending_confirm | |
| `hoat-dong-nghiem-thu` | pending_confirm | |
| `hoat-dong-thien-tai` | pending_confirm | |
| `hoat-dong-atgt` | pending_confirm | |
| `hoat-dong-bao-cao` | pending_confirm | |

## Cấm enqueue từ hub `hoat-dong`

| Control / child | Why |
|-----------------|-----|
| List/sheet sâu (thong-tin · tuan-duong · …) | GAP-LAY-INNER-DEEP · không trên ActivityHome |
| `hoat-dong-tai-san` từ root HUB | GAP-LAY-HUB-7 · không có row |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| Invent duty / badge tiles | không có trên web hub |

**GAP-MOB-ACT-01:** ok — 1 slug owner.  
**GAP-MOB-ACT-03:** 6 row → pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.  
**GAP-MOB-BFF-01:** api none · Step 4b N/A.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T04:38:00.000Z |
| taskId | `task_b7ee0c01` |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
