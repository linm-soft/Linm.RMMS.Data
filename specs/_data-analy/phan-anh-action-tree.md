# Action tree — phan-anh

| | |
|---|---|
| feature | `phan-anh` |
| owner | **this pack** · BY-URL sheet Phản ánh hiện trường |
| parent | Field hub / home |
| demo | N/A · zone `#FR-REFLECT` · `FR-00` · Design dual proto pending |
| kind | **`sheet`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_f567cb26` |
| generatedAt | `2026-11-20T06:01:00.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Web `/phan-anh` | FieldReflectLayout + IncidentCreate | Native owner slug `phan-anh` · dual |
| Peer `field-reflect` | native screen pack | **keep** · **không** overwrite / enqueue |
| Capture | IncidentCaptureSheet / photo-geo | openCapture → `anh-vi-tri` · MediaIds+pins |
| Create | POST incidents | cùng wire · image-marks · offline queue |
| Sessions | live | live-only · **cấm** itemsOrDemo |

**Enqueue sibling:** none — peers đã có pack · shared_action capture only.

## Tree

```
field-hub / home / patrol-home
├── phan-anh                   ← owner BY-URL sheet · **this turn**
│   ├── (pick asset)           ← cùng slug
│   ├── (form kind/chk/…)      ← cùng slug
│   ├── anh-vi-tri             ← shared_action openCapture · **không** enqueue
│   ├── (Tạo vấn đề)           ← POST incident · cùng slug
│   └── (offline queue)        ← fail path · **không** enqueue
├── field-reflect              ← peer keep · **không** overwrite
├── van-de-moi                 ← sibling OUT · cùng component · slug khác
├── chup-hien-truong           ← sibling OUT · VIS · **không** gộp
├── camera-tuan                ← sibling OUT · finder · **không** gộp
└── van-de                     ← list sau tạo · **không** enqueue
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `phan-anh` | Field hub | Phản ánh hiện trường | `#FR-REFLECT` | sheet | unique | web FieldReflect | DES-MOB-FIELD-REFLECT | entry | **this turn** `task_f567cb26` |
| `field-reflect` | patrol-home | peer screen | `#sc-field-reflect` | screen | peer | — | DES-MOB-FIELD-REFLECT | keep | **không** overwrite |
| `anh-vi-tri` | PhotoRow | object geo capture | `#sheet-pgc` | sheet | shared_action | owner avt | DES-MOB-PGC | openCapture | **không** |
| `van-de-moi` | van-de | Ghi sự cố | IncidentCreate | sheet | peer OUT | same page | — | **không** gộp | **không** |
| `chup-hien-truong` | van-de | VIS detect | `#sc-vis-capture` | sheet | peer OUT | — | — | **không** gộp | **không** |
| `van-de` | shell | list | list | list | nav | — | — | after create | **không** |
| `web-rmms-field-reflect` | web | SSOT UI | FR-00 | — | peer | — | — | cite | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pick / identify / asset grid | cùng slug |
| kind / checklist / photos / chainage | cùng slug |
| session / assignee / GPS / severity / desc | cùng slug |
| resolved / create / validation / leave | cùng slug |
| gpsDeny / toasts | cùng slug |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** |
| field-reflect / van-de-moi / chup-hien-truong | **peer keep / OUT** · **không** overwrite / enqueue |
| anh-vi-tri | **shared_action** openCapture · **không** enqueue |

**GAP-MOB-ACT-01…04:** ok · **GAP-MOB-BFF-01:** proxy live · **GAP-MOB-PA-SESS-01:** Dev live-only.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T06:01:00.000Z |
| versionGate | first-write |
| contentHash | sha256:phan-anh-action-tree-20261120 |
| ctxHash | sha256:phan-anh-ctx-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
