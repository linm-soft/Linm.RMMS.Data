# Action tree — van-de-checklist

| | |
|---|---|
| feature | `van-de-checklist` |
| owner | **this pack** · BY-URL sheet Mẫu kiểm tra |
| parent | `van-de` toolbar |
| demo | N/A · zone `INC-CFG` · Design dual proto pending |
| kind | **`sheet`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_39107987` |
| generatedAt | `2026-11-20T09:18:52.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Web `/van-de/checklist` | IncidentChecklistConfigPage | Native owner slug `van-de-checklist` · dual |
| iOS list CTA | toast «Mẫu kiểm tra — sắp có» | real sheet · **replace stub** |
| Catalog CRUD | live BFF checklist tabs/lines | cùng wire · Admin delete |
| Consumer | `van-de-moi` GET ticks | **keep** · **không** gộp admin UI |

**Enqueue sibling:** none — peers/siblings đã có pack hoặc OUT.

## Tree

```
van-de
├── van-de-checklist           ← owner BY-URL sheet · **this turn**
│   ├── (pick asset)           ← cùng slug
│   ├── (tabs / lines edit)    ← cùng slug INC-CFG
│   ├── (confirm draft)        ← cùng slug checklist-confirm
│   └── (reload GET)           ← sau write
├── van-de                     ← parent list · entry / back
├── van-de-moi                 ← consumer GET checklist · **không** enqueue
├── van-de-detail / trao-doi   ← siblings OUT · **không** gộp
└── web-rmms-incident          ← peer cite · **không** overwrite
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `van-de-checklist` | van-de | Mẫu kiểm tra | `INC-CFG` | sheet | unique | web IncidentChecklistConfig | DES-MOB-INC-CFG | toolbar | **this turn** `task_39107987` |
| `van-de` | shell | list parent | `INC-L` | list | nav | — | — | entry/back | **không** |
| `van-de-moi` | van-de | Ghi sự cố (GET chk) | `INC-N` | sheet | peer consumer | — | — | ticks only | **không** gộp |
| `web-rmms-incident` | web | SSOT UI | INC-CFG | — | peer | — | — | cite | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| assetSearch / pick | cùng slug |
| tabs / show / rename / reorder | cùng slug |
| add tab / add line | cùng slug |
| checklist-confirm · Lưu/Hủy | cùng slug |
| delete Admin | cùng slug · gate |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** |
| van-de-moi / van-de-detail / van-de-trao-doi | **peer/sibling keep** · **không** overwrite / enqueue |

**GAP-MOB-ACT-01…04:** ok · **GAP-MOB-BFF-01:** proxy live · **GAP-MOB-VDC-DEL-01:** Admin delete.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T09:18:52.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-checklist-at-20261120 |
| ctxHash | sha256:van-de-checklist-ctx-20261120 |
| taskId | `task_39107987` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
