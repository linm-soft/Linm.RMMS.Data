# UX analy — toi-ly-trinh

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-ly-trinh-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi #meChainage → push toi-ly-trinh / ME-CHAINAGE (DES-MOB-CHAINAGE)
  GET auth/profile → segments + confirmations / empty / error
  Cập nhật lý trình → nav xac-nhan-tuyen?cap-nhat=1 (0 POST)
  appear/resume → refresh GET
  back → toi
```

In-page tabs: **none**. Filter: **none**. Export: **none**. TabBar chrome: **không** trên slug này (push từ Tôi).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-CHAINAGE `ME-CHAINAGE` | Lý trình của tôi | LargeTitle + back | TopAppBar + back | primary CTA |
| `#currentCard` | Lý trình hiện tại | card scroll | card scroll | — |
| `#historyCard` | Lịch sử xác nhận | card scroll | card scroll | — |
| `#updateChainage` | Cập nhật lý trình | primary | primary | nav sibling |
| `#toastFail` | Load fail | toast | toast | — |

## 3. Zone

### DES-MOB-CHAINAGE `ME-CHAINAGE`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| Current card | Section + span lines / empty | `.card` `data-field=segment` | `LinmCard` + Text | same |
| History card | Section + rows / empty | `.card` `data-field=confirmation` | `LinmCard` + Text | same |
| Loading | Đang tải… | `.meta` | Text / busy | same |
| Error | Không tải được lý trình. | toast | `LinmToast` | same |
| Empty segments | Chưa có tuyến và lý trình. | empty caption | Text empty | same |
| Empty history | Chưa có lần xác nhận. | empty caption | Text empty | same |
| CTA | Cập nhật lý trình | `.btn` `data-field=chainage.update` | `LinmPrimaryButton` | same |

**States:** loading · ready · empty-segments · empty-history · error · refresh · leave N/A  
**OUT:** typed CRUD · filter · search · export · invent ly-trinh · GIS · POST trên slug · gộp sibling/shell.

## 4. Copy SSOT

Lý trình của tôi · Lý trình hiện tại · Chưa có tuyến và lý trình. · Lịch sử xác nhận · Chưa có lần xác nhận. · Xác nhận quản lý, không tuyến · Cập nhật lý trình · Đang tải… · Không tải được lý trình. · `—`

Span format: `{tên} - Km {cột} + {mét}m` · range ` – ` (**GAP-F-TLT-01**). Datetime: `vi-VN`.

**Cấm trên máy:** «bản Gói N» · device label trên title · watermark process · raw `alert` · mock spans khi BFF OK.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug này (signal ở parent `toi` hero).

## 7. Pictogram

Back system chevron dual. CTA primary solid — **cấm** `Icons.Filled` / Material `Build`. Không bắt buộc glyph section.

## 8. Motion

Không `/wf-anim`. Toast auto-dismiss · CTA tap feedback · refresh on appear.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-F-TLT-01 | spanLine format | **PASS** · mirror web |
| GAP-F-TLT-02 | CTA nav only | **PASS** · 0 POST trên slug |
| GAP-F-TLT-03 | empty segments | **PASS** · `#noSpan` |
| GAP-F-TLT-04 | manager copy | **PASS** · «Xác nhận quản lý, không tuyến» |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** `ME-CHAINAGE` ios+android |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | card / primary / toast | **implement_kit** dual |
| GAP-MOB-ACT-07 | no typed CRUD | **PASS** · sheet RO only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:00:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
