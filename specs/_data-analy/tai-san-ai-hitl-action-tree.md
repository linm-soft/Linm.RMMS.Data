# Action tree — tai-san-ai-hitl

| | |
|---|---|
| feature | `tai-san-ai-hitl` |
| owner | **this pack** · HITL `/tai-san/ai/hitl/:id` |
| parent | `tai-san-ai` · sau detect |
| kind | `sheet` (STATUS · BY-URL) |
| web | `AssetAiHitlPage` · AA-10…14 |
| taskId | `task_bb90ba95` |

## Tree

```
tai-san
├── tai-san-ai                 ← parent detect · cite · **không** overwrite
│   └── tai-san-ai-hitl        ← owner · **this turn**
│       ├── (GET Draft / RO)   ← cùng slug · **cấm** enqueue
│       ├── (pin drag local)   ← cùng slug · **cấm** enqueue
│       ├── (confirm / dismiss)← cùng slug · POST · **cấm** enqueue
│       └── (back / leave)     ← nav hub · reuse parent hub · **không** enqueue
├── tai-san-thu-thap           ← sibling hub · **không** gộp
├── tai-san-dieu-chinh         ← sibling · **không** gộp
└── tai-san-danh-sach          ← sibling · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san-ai-hitl` | `tai-san-ai` | Xác nhận TS AI | AA-10…14 · BY-URL sheet | sheet | unique | — (owner) | Primary/Danger | after detect | **this turn** `task_bb90ba95` |
| `tai-san-ai` | `tai-san` | Camera AI detect | parent | sheet | unique | — | Primary detect | hub | **không** (done peer) |
| `tai-san` | `home` | Back Tài sản | nav hub | hub | reuse | `tai-san` | TopBar | after ok / leave | **không** |
| `tai-san-thu-thap` | `tai-san` | Thủ công | sibling | sheet | unique | — | HubTile | hub | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Xác nhận vào sổ | submit · cùng slug + BFF POST confirm |
| Bỏ qua nhận diện sai | submit · cùng slug + BFF POST dismiss |
| Pin drag / locate | form map local · PIN |
| RO fields / score | bind display |
| toast / leave modal | feedback / chrome |
| Back | chrome · hub · leave-guard |

## Enqueue sibling

| feature | status |
|---------|--------|
| detect / upload | **không** — parent `tai-san-ai` |
| Create road-assets / thu-thap | **không** |
| Start sibling không Approve | **cấm** |

**GAP-MOB-ACT-01:** 1 slug owner AA HITL.  
**GAP-MOB-ACT-02:** không gộp detect / collect / adjust / list.  
**GAP-MOB-BFF-01:** confirm/dismiss live — không invent controller.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | `2026-11-20T00:25:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-hitl-action-tree-20261120 |
| taskId | `task_bb90ba95` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
