# Action tree — cuc-duong-day-nong

| | |
|---|---|
| feature | `cuc-duong-day-nong` |
| owner | **this pack** · Đường dây nóng · `#sc-cuc-hotline` · `LAY-M4` |
| parent | `cuc` (PublicHome door hot) |
| web | `HotlinePage.tsx` · route `/cuc/duong-day-nong` |
| kind | `sheet` |
| taskId | `task_e3f8a3d9` |

## Tree

```
cuc
└── cuc-duong-day-nong          ← door «Đường dây nóng» · owner · this turn
    ├── (tel dial)              ← cùng slug · OS tel: · **cấm** enqueue
    ├── (static pills)          ← org / address · controlHint · **cấm** enqueue
    └── phan-anh                ← CTA «Gửi phản ánh, kiến nghị» · route `/phan-anh` · reuse
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `cuc-duong-day-nong` | `cuc` | Door hotline | PublicHome door · `/cuc/duong-day-nong` · `LAY-M4` | sheet | unique | — | `InAppLink` red door / PhoneWhite | hub `cuc` | **this turn** `task_e3f8a3d9` |
| `phan-anh` | `cuc-duong-day-nong` | CTA mail | `data-field=mail` · `/phan-anh` | sheet | reuse | `phan-anh` (URL-MAP live) | `InAppLink` + Pen | hotline card footer | **pending_confirm** (không auto start) |
| `cuc` | — | stay hub | after back | hub | reuse | `cuc` | — | nav back | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| Tap số `1900 545 570` | OS dialer · cùng slug behavior |
| org / address text | static display · controlHint |
| Hero band image | chrome visual · không màn mới |
| Back | pop parent `cuc` |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `phan-anh` | pending_confirm | CTA route đã có URL-MAP · **reuse** — chỉ confirm wire từ hotline nếu chưa có task nav; **cấm** start implement trong role này |

## Cấm enqueue

| Control | Why |
|---------|-----|
| Tel dial | OS action · cùng slug |
| Static fields | input/display · không màn mới |
| invent `duty-logs` hotline sổ | ≠ public sheet · GAP-MOB-ACT |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** CTA `phan-anh` stamped pending_confirm.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue submit trên owner (không có submit).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:20:19.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
