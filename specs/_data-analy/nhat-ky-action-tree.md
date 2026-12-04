# Action tree — nhat-ky (verify BY-URL + JournalEntryPage)

Scan SSOT: `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` · `JournalEntryPage.tsx` / paths  
Verify web zones — **không** bịa nút.

```
nhat-ky                            ← kind=hub · /nhat-ky · **this turn**
├── nhat-ky-session                ← resolve hit replace · enqueue
├── nhat-ky-moi                    ← (từ session list Ghi) · enqueue · **không** trên hub
├── nhat-ky-line                   ← (từ session row) · enqueue · **không** trên hub
└── tuan-duong                     ← empty CTA «Về tuần đường» · enqueue (parent field · không gộp)
```

Tab field shell = `shell-tabs` `shared_kit` — **không** enqueue.  
Cùng route trên 2 chỗ = **một** slug.

| feature | parent | action | demo/web | kind | share | reuse | mapCite | enqueue |
|---------|--------|--------|----------|------|-------|-------|---------|---------|
| `nhat-ky` | — | Sổ nhật ký hub | `/nhat-ky` `JournalEntryPage` `TD-04` | hub | unique | peer cam-journal cite | Empty · PrimaryButton | **this turn** `task_d811ff86` |
| `nhat-ky-session` | `nhat-ky` | List dòng ca | replace khi có ca · `/nhat-ky/:sessionId` | list | unique | peer `web-rmms-cam-journal` JL-02 | JournalListPage | **pending_confirm** |
| `nhat-ky-moi` | `nhat-ky-session` | Ghi dòng mới | `/moi` | sheet | unique | peer JL-01 create | JournalFormPage | **pending_confirm** |
| `nhat-ky-line` | `nhat-ky-session` | Sửa / xem dòng | `/:lineId` | sheet | unique | peer JL-01 edit | JournalFormPage | **pending_confirm** |
| `tuan-duong` | — | Empty CTA | «Về tuần đường» | hub | reuse | — | PrimaryButton | **pending_confirm** (đã có pipeline · không start) |

## Chrome (không enqueue)

| Control | Lý do |
|---------|--------|
| pageTitle «Sổ nhật ký» | shell chrome |
| Loading «Đang tải…» | feedback |
| Empty title/body | feedback no-session |
| Error banner | feedback load fail |
| System back | chrome nav |
| Filter / export / typed CRUD | **không** trên slug · GAP-MOB-ACT-07 |

**GAP-MOB-ACT-01:** không. Hub = 1 slug `nhat-ky`.  
**GAP-MOB-ACT-02:** không. Resolve redirect = sibling route.  
**GAP-MOB-ACT-03:** sibling list/form → enqueue `pending_confirm` (không start trong task analy).  
**GAP-MOB-ACT-07:** không enqueue FilterBar/export/typed CRUD.

## Peer / khác slug (cấm gộp)

| feature | Note |
|---------|------|
| `web-rmms-cam-journal` | peer web list/form · cite parity · **cấm** overwrite |
| `tuan-duong` | parent field · empty CTA target |
| `cong-viec-nhat-ky` | WO timeline `/cong-viec/nhat-ky` — **khác** slug |
| `rpt-nhat-ky-*` | Kind E report — **cấm** gộp |
| `phat-hien-review` | đối chiếu dòng · peer C — **không** gộp |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:53:16.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-action-tree-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
