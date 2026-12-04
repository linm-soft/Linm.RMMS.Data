# Action tree — cuc-thong-tin (Info hub)

| | |
|---|---|
| feature | `cuc-thong-tin` |
| owner | **this pack** · Info hub · `#sc-cuc-thong-tin` · `LAY-M2` |
| parent | `cuc` · doorInfo · deep-link `/cuc/thong-tin` |
| web | `InfoHubPage.tsx` · route `/cuc/thong-tin` |
| kind | `hub` |
| taskId | `task_67966f65` |

## Tree

```
cuc                              ← parent hub (đã ship analy)
└── cuc-thong-tin                ← kind=hub · LAY-M2 · owner · this turn · auth
    ├── cuc-mang-luoi            ← rowNet · enqueue
    ├── cuc-tai-san              ← rowWorks · enqueue
    └── cuc-ban-do-so            ← rowMap · enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-thong-tin` | `cuc` | Info hub | `/cuc/thong-tin` · `LAY-M2` · `cuc-info` | hub | unique | — | band + 3 rows + auth | doorInfo | **this turn** `task_67966f65` |
| `cuc-mang-luoi` | `cuc-thong-tin` | Row net | `publicCucPaths.net` · `/cuc/mang-luoi` | list | unique | analy stub draft | RoadMark + net/netSub | hub rows | **pending_confirm** |
| `cuc-tai-san` | `cuc-thong-tin` | Row works | `publicCucPaths.works` · `/cuc/tai-san` | hub | unique | — | BridgeMark + works/worksSub | hub rows | **pending_confirm** |
| `cuc-ban-do-so` | `cuc-thong-tin` | Row map | `publicCucPaths.map` · `/cuc/ban-do-so` | map | unique | analy stub draft | Pin + map/mapSub | hub rows | **pending_confirm** |
| `dang-nhap` | — | Auth gate | `infoLogin` next= | sheet | reuse | `dang-nhap` | — | guest open hub | **không** (auth chrome · reuse) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / shell stack header | chrome · LOOKUP title |
| bandPhoto | decorative Image |
| row chevron | chrome |
| Back → `cuc` | parent nav |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `cuc-mang-luoi` | pending_confirm | Net list URL-MAP · stub draft · **cấm** start trong role này |
| `cuc-tai-san` | pending_confirm | Works / asset activity hub |
| `cuc-ban-do-so` | pending_confirm | Digital map · stub draft |

## Cấm enqueue từ hub `cuc-thong-tin`

| Control / child | Why |
|-----------------|-----|
| `cuc-mang-luoi-detail` | không có trên InfoHub — thuộc net list |
| Login form submit | GAP-MOB-ACT-07 · auth reuse |
| Invent tile ngoài 3 rows web | không có trên InfoHubPage |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** 3 rows → pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:31:34.000Z |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
