# Action tree — chup-hien-truong

| | |
|---|---|
| feature | `chup-hien-truong` |
| owner | **this pack** `DES-MOB-VIS-CAPTURE` · Chụp hiện trường / Nhận diện mặt đường |
| parent | `van-de` / `incident-list` (entry banner) · also AI hub chip |
| demo | `#sc-vis-capture` · `DES-MOB-VIS-CAPTURE` · `.vn-banner` `go('chup-hien-truong')` |
| kind | `sheet` (BY-URL/STATUS) · surface = **screen** |
| taskId | `task_97dad7e8` |

## Tree

```
van-de / incident-list
├── chup-hien-truong            ← owner · DES-MOB-VIS-CAPTURE · **this turn**
│   ├── (PhotoRow / camera)    ← cùng slug · **cấm** enqueue
│   ├── (GPS stamp / gate)     ← cùng slug · device · **cấm** enqueue
│   ├── (POST detect)          ← cùng slug · ai-vision/detect · **cấm** enqueue
│   ├── (Gắn sự cố)            ← cùng slug · POST incident · **cấm** enqueue
│   ├── (Bỏ qua)               ← chrome dismiss · **cấm** enqueue
│   └── patrol-offline         ← reuse mất sóng · **không** enqueue mới
├── vis-capture                ← peer native cùng wire · **không** overwrite / enqueue
├── van-de-moi / phan-anh      ← sibling form · **không** gộp
├── van-de-detail              ← list cards · **không** gộp
camera-tuan / cam-patrol
└── finder tuần                ← sibling · **không** gộp
anh-vi-tri / photo-geo-capture
└── gim vật thể                ← sibling · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `chup-hien-truong` | `van-de` | Chụp hiện trường / Nhận diện | `.vn-banner` `#i-camera` · `go('chup-hien-truong')` · `#sc-vis-capture` | sheet→screen | unique | — (owner) | Banner `#i-camera` · PhotoRow | list banner | **this turn** `task_97dad7e8` |
| `chup-hien-truong` | AI hub / chip | Nhận diện mặt đường | chip jump | screen | shared_action | owner | same | hub | **không** (reuse owner) |
| `vis-capture` | — | peer wire | same BFF | screen | peer | keep | — | — | **không** (không overwrite) |
| `van-de` | — | stay list | after back / Bỏ qua | list | reuse | `van-de` | — | nav back | **không** |
| `patrol-offline` | `chup-hien-truong` | sync queue | offline | hub | reuse | `patrol-offline` | — | POST fail | **không** |
| `camera-tuan` | `tuan-duong` | — | sibling | sheet | unique | owner | — | — | **không** (OUT) |
| `anh-vi-tri` | host PhotoRow | — | sibling | sheet | unique | owner | — | — | **không** (OUT) |
| `phan-anh` | `van-de` | — | sibling form | sheet | unique | owner | — | — | **không** (OUT) |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Gắn sự cố | submit · cùng slug + BFF POST incident |
| Bỏ qua | chrome dismiss · nav list |
| PhotoRow / camera slot | form media · cùng slug |
| Loc / Acc / Phân loại / Mức | display bind detect + GPS |
| validationBanner / toast | feedback Pattern B |
| GPS deny modal | reuse `DES-MOB-GPS-DENY` |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** — CTA route đã có owner (`van-de` · peers giữ) |
| Attach / detect / camera / skip / GPS | **cùng slug** — **cấm** enqueue (`GAP-MOB-ACT-07`) |
| Start sibling không Approve | **cấm** (`GAP-MOB-ACT-06`) |

**GAP-MOB-ACT-01:** không — 1 slug owner `#sc-vis-capture` / `chup-hien-truong`.  
**GAP-MOB-ACT-02:** không gộp camera-tuan / anh-vi-tri / phan-anh / cam-patrol.  
**GAP-MOB-ACT-03:** entry banner BY-URL · this turn fills owner.  
**GAP-MOB-ACT-04:** share/mapCite stamped.  
**GAP-MOB-BFF-01:** không thiếu controller — path domain live.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.2 |
| generatedAt | `2026-11-20T02:28:17.000Z` |
| versionGate | rechecked |
| contentHash | sha256:chup-hien-truong-action-tree-20261120 |
| taskId | `task_97dad7e8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.2 versionGate=rechecked -->
