# Action tree — anh-vi-tri

| | |
|---|---|
| feature | `anh-vi-tri` |
| owner | **this pack** · BY-URL sheet capture + gim + object geo + HITL map |
| parent | host PhotoRow · consumers `phan-anh` · `chup-hien-truong` · `field-reflect` |
| demo | N/A · zone `#sheet-pgc` · Design dual proto pending |
| kind | **`sheet`** (STATUS · BY-URL · CTX) |
| changeScope | `new_page` |
| taskId | `task_ad656dda` |
| generatedAt | `2026-11-20T04:07:23.000Z` |

## § Delta Current vs New

| Action | Current | New |
|--------|---------|-----|
| openCapture host | GPS chỗ đứng / detect only | → sheet `anh-vi-tri` · object lat/lng + attachmentId |
| File upload | peer mobile-bff-file / photo-geo-capture | purpose=`photo-geo-capture` · cùng files/* · **cấm** invent |
| Map | patrol-pin = chỗ đứng | HITL object pin · reuse ban-do · **khác** patrol-pin |
| Detect Lat/Lng | photographer / stub | object HITL optional |
| BY-URL owner | web `/anh-vi-tri` · peer slug photo-geo-capture | native owner slug `anh-vi-tri` · peer keep |

**Enqueue sibling:** none — consumers đã có pack · shared_action openCapture only · peer `photo-geo-capture` **không** enqueue.

## Tree

```
patrol-home / incident-list / van-de
├── phan-anh / van-de-moi      ← consumer · PhotoRow openCapture
├── chup-hien-truong           ← sibling OUT · detect mặt đường · **không** gộp
├── field-reflect              ← consumer · openCapture('photo-geo')
├── photo-geo-capture          ← peer keep · cùng wire · **không** overwrite
└── anh-vi-tri                 ← owner BY-URL · sheet · **this turn**
    ├── (capture + EXIF + IMU) ← cùng slug · on-device
    ├── (gim 1 pin)            ← cùng slug
    ├── (distance + object geo)← cùng slug · pinhole
    ├── (map HITL)             ← reuse ban-do / ban-do-tuan · **không** enqueue
    ├── mobile-bff-file        ← files/* · shared_action · **không** enqueue
    └── (optional detect)      ← ai-vision/detect · peer · **không** gộp
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `anh-vi-tri` | host PhotoRow | Chụp + tọa độ vật thể | `#sheet-pgc` | sheet | unique | peer photo-geo | DES-MOB-PGC · `#i-camera` | openCapture | **this turn** `task_ad656dda` |
| `photo-geo-capture` | host | peer pack | sheet-pgc | sheet | peer | — | DES-MOB-PGC | same wire | **không** overwrite |
| `mobile-bff-file` | platform | files init/PUT/commit | PhotoRow | sheet | shared_action | owner file | files/* | upload | **không** |
| `phan-anh` / `van-de-moi` | home | form + MediaIds | form photos | sheet | shared_action | owner avt | photos | consumer | **không** |
| `chup-hien-truong` | van-de | detect + ảnh | `#sc-vis-capture` | sheet | peer OUT | — | — | **không** gộp | **không** |
| `field-reflect` | patrol-home | form + ảnh | PhotoRow | screen | shared_action | owner avt | PhotoRow | consumer | **không** |
| `patrol-pin` | patrol-home | GPS **chỗ đứng** | pin-here | sheet | peer | — | — | **khác** object | **không** |
| `ban-do` / `ban-do-tuan` | map | HITL drag | map overlay | — | shared_action | map | pin | HITL | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| shutter / preview / gim | cùng slug |
| distance / object coord rows | derived on-device |
| map confirm / banners | HITL chrome cùng slug |
| gpsDeny / toastFail / toastOk | cùng slug |
| files lifecycle | reuse mobile-bff-file paths |

## Enqueue sibling

| feature | status |
|---------|--------|
| — | **none** |
| photo-geo-capture | **peer keep** · cùng wire · **không** overwrite / enqueue |
| phan-anh / chup-hien-truong / field-reflect | **không** enqueue — chỉ bind openCapture + return payload |
| mobile-bff-file | **peer done** · reuse |
| patrol-pin | **peer** · chỗ đứng · **không** gộp |

**GAP-MOB-ACT-01…04:** ok · **GAP-MOB-BFF-01:** files live · object geo = device · BE object cols = SA.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:07:23.000Z |
| versionGate | first-write |
| contentHash | sha256:anh-vi-tri-action-tree-20261120 |
| ctxHash | sha256:anh-vi-tri-ctx-20261120 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
