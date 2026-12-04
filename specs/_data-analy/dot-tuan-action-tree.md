# Action tree — dot-tuan (verify BY-URL + WaveDHubPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `WaveDHubPage.tsx` / `paths.ts`  
Verify web zones — **không** bịa nút.

```
dot-tuan                           ← kind=hub · /dot-tuan · **this turn**
├── tuan-duong-ket-ca              ← btnClose · enqueue
├── kien-nghi                      ← btnPetitions · enqueue
├── kien-nghi-moi                  ← (từ list) · enqueue · **không** trên hub
├── kien-nghi-detail               ← (từ list) · enqueue · **không** trên hub
├── tuan-kiem                      ← btnInspect · enqueue (peer hub · không gộp)
└── tuan-duong                     ← back PEER_A_HUB · cite · **không** overwrite
```

Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `dot-tuan` | — | Hub kết ca đợt D | `/dot-tuan` `WaveDHubPage` `D-00` | hub | shared_action owner | peer `tuan-duong` cite | `LinmListRow` / Primary | **this turn** `task_855c7752` |
| `tuan-duong-ket-ca` | `dot-tuan` / `tuan-duong` | Kết ca / bàn giao / tạm dừng | `btnClose` · `/tuan-duong/:id/ket-ca` | sheet | unique | CloseSessionPage | PUT sessions | **pending_confirm** |
| `kien-nghi` | `dot-tuan` | Sổ kiến nghị | `btnPetitions` · `/kien-nghi` | list | unique | PetitionListPage | GET petitions | **pending_confirm** |
| `kien-nghi-moi` | `kien-nghi` | Tạo kiến nghị | list CTA | sheet | unique | — | POST petitions | **pending_confirm** |
| `kien-nghi-detail` | `kien-nghi` | Chi tiết KN | list row | sheet | unique | — | GET petition | **pending_confirm** |
| `tuan-kiem` | `dot-tuan` | Tuần kiểm (phiếu / giao BDTX) | `btnInspect` · `/tuan-kiem` | hub | unique | InspectHub | peer | **pending_confirm** |
| `tuan-duong` | — | Back / Field hub | `PEER_A_HUB` | hub | unique | cite | Back | cite only |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| Shell title Kết ca | chrome |
| Loading / error / empty copy | display |
| Session card RO fields | bind · không route riêng |
| Foot / watermark | **cấm** ship |

**GAP-MOB-ACT-01:** không. Hub = 1 slug `dot-tuan`.  
**GAP-MOB-ACT-02:** không. Action có route = sibling.  
**GAP-MOB-ACT-03:** sibling route → enqueue `pending_confirm` (không start).  
**GAP-MOB-ACT-07:** không enqueue FilterBar/export/typed CRUD trên hub.

## Peer / Activity (cấm gộp)

| feature | Note |
|---------|------|
| `tuan-duong` | Field hub · back target · **cấm** overwrite |
| `web-rmms-mobile-d` | wave D web packet · cite only |
| `tuan-duong-ket-ca` | owns PUT · **không** embed form trên hub |
| `kien-nghi*` | owns petitions · **không** list trên hub |
| `cuc-*` / `hoat-dong-*` | Activity · **khác** field hub đợt D |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:00:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5ea485001888426f2e921db4fe218405ded97a1bed80bb61d1903ee8a18715 |
| status | done |
