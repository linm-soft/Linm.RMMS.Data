# Action tree — van-de-detail

| | |
|---|---|
| feature | `van-de-detail` |
| owner | **this pack** · BY-URL sheet Chi tiết sự cố |
| parent | `van-de` · after `van-de-moi` |
| demo | N/A · zone `INC-D` · Design dual proto pending |
| kind | **`sheet`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_6ce155ad` |
| generatedAt | `2026-11-20T11:11:48.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Web `/van-de/:id` | IncidentDetailPage | Native owner slug `van-de-detail` · dual |
| Peer `incident-detail` | native pack | **keep** · **không** overwrite / enqueue |
| Load | GET by id | cùng wire live |
| Close | POST close + note | cùng slug · roleCaps |
| Trao đổi / Ước lượng / Giao việc | peer nav | `van-de-trao-doi` · `uoc-luong` · `cong-viec` · **không** enqueue this turn |
| Map focus | parent map query | `van-de?view=map&focus=` · **không** enqueue |

**Enqueue sibling:** none — peers/siblings đã có pack hoặc OUT · nav-only.

## Tree

```
van-de / van-de-moi
├── van-de-detail              ← owner BY-URL sheet · **this turn**
│   ├── (GET by id)            ← cùng slug API · **cấm** enqueue
│   ├── (Đóng sự cố)           ← POST close · cùng slug · **cấm** enqueue
│   ├── van-de-trao-doi        ← CTA Trao đổi · nav · **không** enqueue
│   ├── uoc-luong              ← CTA Ước lượng · nav · **không** enqueue
│   ├── cong-viec              ← CTA Giao việc · nav · **không** enqueue
│   └── (map focus)            ← GPS → van-de?view=map · **không** enqueue
├── van-de                     ← parent list · back
├── van-de-moi                 ← entry after create · **không** gộp
├── van-de-checklist           ← sibling OUT · **không** gộp
└── incident-detail            ← peer keep · **không** overwrite
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `van-de-detail` | van-de / van-de-moi | Chi tiết sự cố | `INC-D` | sheet | unique | web IncidentDetail | DES-MOB-INC-DETAIL | card / after create | **this turn** `task_6ce155ad` |
| `van-de` | shell | list parent / map focus | `INC-L` | list | nav | — | — | back / GPS | **không** |
| `van-de-trao-doi` | detail | Trao đổi | CH-04 | sheet | nav | owner chat | — | CTA | **không** |
| `uoc-luong` | detail | Ước lượng | — | sheet | nav | owner estimate | — | CTA | **không** |
| `cong-viec` | detail | Giao việc xử lý | — | screen | nav | owner work | — | CTA roleCaps | **không** |
| `incident-detail` | — | peer pack | `#sc-incident-detail` | sheet→screen | peer | — | DES-MOB-INC-DETAIL | keep | **không** overwrite |
| `van-de-moi` | van-de | entry after Create | `INC-N` | sheet | shared_action | — | — | post-create | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| back / title / loading / error | chrome |
| hero code · badge · rows · photos | display bind |
| close note · Đóng sự cố | submit · cùng slug + BFF POST close |
| GET `incident/incidents/{id}` | cùng slug API · **cấm** enqueue |
| toast close ok/fail | feedback |
| `?peer=chat\|estimate` redirect | cùng route → sibling replace |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** |
| van-de-trao-doi / uoc-luong / cong-viec / van-de | **nav / parent reuse** · **không** enqueue |
| incident-detail | **peer keep** · **không** overwrite / enqueue |

**GAP-MOB-ACT-01…04:** ok · **GAP-MOB-BFF-01:** proxy live · **GAP-MOB-VDD-ROLE-01:** Dev roleCaps close/assign.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:11:48.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-detail-action-tree-20261120 |
| ctxHash | sha256:van-de-detail-ctx-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
