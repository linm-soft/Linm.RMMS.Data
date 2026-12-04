# Action tree — tai-san (Hub Tài sản `/tai-san`)

| | |
|---|---|
| feature | `tai-san` |
| owner | **this pack** · `#sc-tai-san` · zones AH-02…AH-07 |
| parent | `trang-chu` / shell · alias `/asset` |
| web | `WebRmmsAssetHub/AssetHubPage.tsx` · `/tai-san` |
| kind | `hub` |
| taskId | `task_75549978` |

## Tree

```
trang-chu / shell
└── tai-san                         ← kind=hub · AH-* · owner · this turn · auth
    ├── (wallet AH-02..04)          ← same-slug display · **cấm** enqueue
    ├── (reload / loading / guest)  ← chrome · **cấm** enqueue
    ├── tai-san-ket-cau             ← tileKcht · pending_confirm
    ├── tai-san-danh-sach           ← tileList · pending_confirm
    ├── tai-san-thu-thap            ← tileCollect · pending_confirm
    ├── tai-san-ai                  ← tileAi + pendingCta · pending_confirm
    ├── tai-san-dieu-chinh          ← tileAdjust · pending_confirm
    ├── tai-san-ai-hitl             ← pendingItem · pending_confirm
    └── ban-do                      ← rowGis · **done** (cite · không enqueue)
```

## Rows

| feature | parent | action | demoRel | kind | share | reuse | mapCite | usedOn | enqueue |
|---------|--------|--------|---------|------|-------|-------|---------|--------|---------|
| `tai-san` | `trang-chu` | Hub Tài sản | `/tai-san` · AH-* | hub | unique | peer cite `asset-hub` | AssetHubPage + endpoint | shell / deep-link | **this turn** `task_75549978` |
| `tai-san-ket-cau` | `tai-san` | KCHT tile | `tileKcht` · `/tai-san/ket-cau` | hub | unique | — | paths.kcht | hub tile | **pending_confirm** |
| `tai-san-danh-sach` | `tai-san` | Danh sách | `tileList` | list | unique | — | paths.list | hub tile | **pending_confirm** |
| `tai-san-thu-thap` | `tai-san` | Thêm thủ công | `tileCollect` | sheet | unique | — | paths.collect | hub tile | **pending_confirm** |
| `tai-san-ai` | `tai-san` | Nhận diện ảnh | `tileAi` · pendingCta | sheet | unique | — | paths.ai | tile + CTA | **pending_confirm** |
| `tai-san-dieu-chinh` | `tai-san` | Cập nhật / bớt | `tileAdjust` | list | unique | — | paths.adjust | hub tile | **pending_confirm** |
| `tai-san-ai-hitl` | `tai-san` | HITL Draft | pendingItem | sheet | unique | — | paths.hitl(id) | AH-07 row | **pending_confirm** |
| `ban-do` | `tai-san` | Xem bản đồ | `rowGis` · `/ban-do` | map | reuse | STATUS **done** | paths.gis | AH-06 | **không** (cite done) |
| `trang-chu` | — | Back / guest CTA | `/trang-chu` | hub | reuse | `trang-chu` | — | back · guest | **không** |

## Chrome / same-slug (không enqueue) — GAP-MOB-ACT-07

| Control | Lý do |
|---------|--------|
| pageTitle / reload | shell chrome |
| wallet eyebrow/title/sub | display Live · không route |
| section labels Tra cứu / Thu thập / Quản lý | label · không route |
| loading / guestGate | chrome |
| toast load/candidates error | chrome · **cấm** alert |

## Enqueue sibling (pending_confirm · cấm auto start · GAP-MOB-ACT-06)

| feature | status | note |
|---------|--------|------|
| `tai-san-ket-cau` | **pending_confirm** | draft STATUS · **cấm** auto start |
| `tai-san-danh-sach` | **pending_confirm** | draft |
| `tai-san-thu-thap` | **pending_confirm** | draft |
| `tai-san-ai` | **pending_confirm** | draft |
| `tai-san-dieu-chinh` | **pending_confirm** | draft |
| `tai-san-ai-hitl` | **pending_confirm** | draft |
| `ban-do` | **done** (cite) | rowGis · **không** re-enqueue |

## Cấm enqueue từ hub `tai-san`

| Control / child | Why |
|-----------------|-----|
| `cuc-tai-san` / `hoat-dong-tai-san` | khác URL-MAP ActivityAsset |
| invent `asset-hub` new slug | BY-URL owner = `tai-san` |
| CRUD submit trên hub | GAP-MOB-ACT-07 · form = sibling |
| typed CRUD / export | không có trên hub |

**GAP-MOB-ACT-01:** không — 1 slug owner.  
**GAP-MOB-ACT-03:** siblings stamped pending_confirm · `ban-do` cite done.  
**GAP-MOB-ACT-04:** share/reuse/mapCite stamped.  
**GAP-MOB-ACT-07:** không enqueue wallet/reload/submit.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:03:13.000Z |
| versionGate | ok |
| taskId | `task_75549978` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
