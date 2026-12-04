# Action tree — camera-tuan

| | |
|---|---|
| feature | `camera-tuan` |
| owner | **this pack** · Camera tuần đường · `/camera-tuan` |
| parent | `tuan-duong` / Field hub |
| demo | **N/A** · zone `#sc-cam-patrol` |
| kind | **`sheet`** (BY-URL / STATUS) |
| changeScope | `new_page` |
| taskId | `task_e84b2caf` |
| generatedAt | `2026-11-20T01:25:00.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| Entry hub | tuan-duong quick cam pending_confirm | enqueue **this** slug native |
| Detect/confirm/skip | cùng slug web | cùng slug native · **cấm** enqueue sibling |
| Peer `cam-patrol` | screen pack | **không** overwrite · share domain only |

**Enqueue sibling:** none (chrome same-slug).

## Tree

```
tuan-duong / Field hub
├── phan-anh                     ← sibling · **không** gộp
├── ban-do-tuan                  ← sibling
├── camera-tuan                  ← owner · CP-01 · **this turn**
│   ├── (session stamp)          ← cùng slug · **cấm** enqueue
│   ├── (finder / file / GPS)    ← cùng slug · device
│   ├── (start/stop scan)        ← cùng slug
│   ├── (detect / edge-sync)     ← cùng slug · **cấm** enqueue
│   ├── (capture list)           ← cùng slug
│   ├── (confirm → incident)     ← cùng slug · sheet form
│   ├── (skip)                   ← chrome
│   ├── (leave confirm)          ← chrome
│   └── (offline queue)           ← local · **không** enqueue mới
├── cam-view                     ← OUT · Me JPEG
└── chup-hien-truong             ← sibling wire · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `camera-tuan` | `tuan-duong` | Camera tuần đường | hub quick cam | sheet | unique | — | CamPatrolPage · finder | hub | **this turn** `task_e84b2caf` |
| `camera-tuan` | Field hub | Camera tuần | `/field/cam` | sheet | shared_action | owner | same | field | **không** duplicate task |
| `tuan-duong` | — | hub | after back | hub | reuse | `tuan-duong` | — | nav back | **không** |
| `phan-anh` | hub | Phản ánh tay | sibling | sheet | unique | owner | — | hub | **không** |
| `cam-patrol` | — | peer screen | legacy | screen | peer | owner | DES-MOB | — | **không** overwrite |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Model Sự cố/Biển báo | local state |
| Bắt đầu / Dừng quét | run toggle |
| Source camera/file | local |
| Min score | local filter |
| Finder / stamp / GPS | device + display |
| Detect / edge-sync | submit AI |
| Capture row / view shot | same slug |
| Xác nhận / sheet tạo sự cố | POST incident |
| Bỏ qua | dismiss |
| Validation / offline banner | chrome |
| Leave modal · GPS modal | chrome |
| Toasts | feedback |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** (chrome same-slug) |
| `cam-patrol` | peer — **không** enqueue / overwrite |
| Confirm / detect / skip / camera | **cùng slug** — **cấm** enqueue |

**GAP-MOB-ACT-01…04:** ok · **GAP-MOB-BFF-01:** không.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | 2026-11-20T01:25:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:camera-tuan-action-tree-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
