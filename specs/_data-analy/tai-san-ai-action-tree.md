# Action tree — tai-san-ai

| | |
|---|---|
| feature | `tai-san-ai` |
| owner | **this pack** · Camera AI `/tai-san/ai` |
| parent | `tai-san` hub tile Camera AI |
| kind | `sheet` (STATUS · BY-URL) |
| web | `AssetAiDetectPage` · AA-01…09 |
| taskId | `task_403daf85` |

## Tree

```
tai-san
├── tai-san-ai                 ← owner · **this turn**
│   ├── (camera / PhotoRow)    ← cùng slug · **cấm** enqueue
│   ├── (GPS / route search)   ← cùng slug · **cấm** enqueue
│   ├── (upload + detect)      ← cùng slug · POST detect-assets · **cấm** enqueue
│   ├── (Hủy / back)           ← nav hub · reuse parent · **không** enqueue
│   └── tai-san-ai-hitl        ← sau Gửi nhận diện · sibling HITL · **enqueue**
├── tai-san-thu-thap           ← sibling hub · **không** gộp
├── tai-san-dieu-chinh         ← sibling · **không** gộp
├── tai-san-danh-sach          ← sibling · **không** gộp
└── tai-san-ket-cau            ← sibling · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san-ai` | `tai-san` | Camera AI | AA-* · BY-URL sheet | sheet | unique | — (owner) | HubTile camera | hub Thu thập | **this turn** `task_403daf85` |
| `tai-san` | `home` | Back Tài sản | nav hub | hub | reuse | `tai-san` | TopBar | back / Hủy | **không** |
| `tai-san-ai-hitl` | `tai-san-ai` | Xác nhận TS AI | CTA after detect | sheet | unique | — | Primary | after detect | **yes** (HITL-01) |
| `tai-san-thu-thap` | `tai-san` | Thủ công | sibling | sheet | unique | — | HubTile | hub | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Gửi nhận diện | submit · cùng slug + BFF POST detect |
| Photo / camera | form media · MEDIA |
| GPS / route SearchInput | input/bind |
| nearby warn / toast / banner | feedback |
| Back / Hủy | chrome · parent hub |

## Enqueue sibling

| feature | status |
|---------|--------|
| `tai-san-ai-hitl` | **enqueue** — sau detect · confirm/dismiss **không** ship trên `tai-san-ai` |
| Create road-assets / thu-thap | **không** |
| Start sibling không Approve | **cấm** trừ handoff HITL đã stamp |

**GAP-MOB-ACT-01:** 1 slug owner AA detect.  
**GAP-MOB-ACT-02:** không gộp collect / adjust / list / confirm UI.  
**GAP-MOB-BFF-01:** detect/uploads live — không invent controller.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T05:10:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-action-tree-20261120 |
| taskId | `task_403daf85` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=rechecked -->
