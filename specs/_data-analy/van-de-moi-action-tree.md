# Action tree — van-de-moi

| | |
|---|---|
| feature | `van-de-moi` |
| owner | **this pack** · BY-URL sheet Ghi sự cố |
| parent | `van-de` · `trang-chu` quick |
| demo | N/A · zone `INC-N` · `INC-CAP` · Design dual proto pending |
| kind | **`sheet`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_6774490f` |
| generatedAt | `2026-11-20T07:35:53.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Web `/van-de/moi` | IncidentCreatePage + CaptureSheet | Native owner slug `van-de-moi` · dual |
| Peer `incident-create` / `phan-anh` | native / FieldReflect pack | **keep** · **không** overwrite / enqueue |
| Capture | IncidentCaptureSheet / photo-geo | INC-CAP · openCapture → `anh-vi-tri` · MediaIds+pins |
| Create | POST incidents | cùng wire · image-marks · offline queue |
| Sessions | live | live-only · **cấm** itemsOrDemo |

**Enqueue sibling:** none — peers/siblings đã có pack hoặc OUT · shared_action capture only.

## Tree

```
trang-chu / van-de
├── van-de-moi                 ← owner BY-URL sheet · **this turn**
│   ├── (pick asset)           ← cùng slug
│   ├── (form kind/chk/…)      ← cùng slug INC-N
│   ├── INC-CAP                ← capture sheet cùng route
│   ├── anh-vi-tri             ← shared_action openCapture · **không** enqueue
│   ├── (Tạo vấn đề)           ← POST incident · cùng slug
│   └── (offline queue)        ← fail path · **không** enqueue
├── van-de                     ← parent list · back / after create
├── van-de-detail              ← after create nav · **không** enqueue this turn
├── phan-anh / incident-create ← peer keep · **không** overwrite
├── chup-hien-truong           ← sibling OUT · VIS · **không** gộp
└── van-de-checklist / trao-doi ← siblings OUT · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `van-de-moi` | van-de / trang-chu | Ghi sự cố | `INC-N` | sheet | unique | web IncidentCreate | DES-MOB-INC-FORM | entry | **this turn** `task_6774490f` |
| `van-de` | shell | list parent | `INC-L` | list | nav | — | — | FAB/back | **không** |
| `anh-vi-tri` | PhotoRow | object geo capture | `#sheet-pgc` | sheet | shared_action | owner avt | DES-MOB-PGC | openCapture | **không** |
| `phan-anh` | Field hub | peer FieldReflect | `#FR-REFLECT` | sheet | peer OUT | same page | — | **không** gộp | **không** |
| `incident-create` | home | peer screen | `#sc-inc-form` | screen | peer | — | DES-MOB-INC-FORM | keep | **không** overwrite |
| `chup-hien-truong` | van-de | VIS detect | `#sc-vis-capture` | sheet | peer OUT | — | — | **không** gộp | **không** |
| `web-rmms-cam-incident` | web | SSOT UI | INC-N | — | peer | — | — | cite | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pick / identify / asset grid | cùng slug |
| kind / checklist / photos / chainage | cùng slug |
| session / assignee / GPS / severity / desc | cùng slug |
| resolved / create / validation / leave | cùng slug |
| INC-CAP capture sheet | cùng route |
| gpsDeny / toasts | cùng slug |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** |
| phan-anh / incident-create / chup-hien-truong | **peer keep / OUT** · **không** overwrite / enqueue |
| anh-vi-tri | **shared_action** openCapture · **không** enqueue |
| van-de-detail | after-create nav · **không** enqueue this turn |

**GAP-MOB-ACT-01…04:** ok · **GAP-MOB-BFF-01:** proxy live · **GAP-MOB-VDM-SESS-01:** Dev live-only.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T07:35:53.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-moi-action-tree-20261120 |
| ctxHash | sha256:van-de-moi-ctx-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
