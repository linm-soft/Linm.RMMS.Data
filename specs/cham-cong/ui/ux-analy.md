# UX analy — cham-cong

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/cham-cong-control-hint.md` (hash skip) · po-compact  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · hero green `#1B8A4A`→`#0F5C30` (Android) / `#34C759`→`#248A3D` (iOS) · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface iOS `#F2F2F7` / Android `#FFFBFE`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
Field/patrol segment → Chấm công (idx 1) → /cham-cong ATT-01
  GET patrol/attendance-logs → hero + 7-day
  Chấm vào → GPS → POST → toast + refresh
  GPS deny → GpsDenyModal · no POST
  Báo cáo → /cham-cong/report
  day row → /cham-cong/day/:key
  segment 0 → pop patrol-home
```

In-page tabs: **none** (segment = entry only). Filter: **none**. Export: **none**.

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-ATT `ATT-01` `#sc-attendance` | Chấm công | LargeTitle + pill segment | LargeTitle + underline tabs | hero + list |
| hero / checkIn / report | HeroCard | green gradient card | green gradient card | Chấm vào · Báo cáo |
| section7d / dayRows | 7 ngày | inset grouped list | elevated card list | tap day |
| DES-MOB-GPS-DENY | GpsDenyModal | sheet/alert dual | dialog | Cài đặt / Để sau |

## 3. Zone

### DES-MOB-ATT `ATT-01`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Title | Chấm công | `.large-title` | `LinmLargeTitle` | same / TopBar |
| Segment | Tuần đường / Chấm công | `.seg` | `LinmSegment` | TabRow style |
| Hero | status + GPS + CTA | `.hero-card` | `LinmHeroCard` | same |
| Check-in | Chấm vào | `.btn-white` | `LinmHeroAction` primary | same |
| Report | Báo cáo | `.btn-ghost` | `LinmHeroAction` ghost | same |
| Section | 7 ngày gần đây | `.section-label` | `LinmSectionLabel` | same |
| Rows | day · time · badge | `.row` + `.badge` | `LinmListRow` | same |
| Empty | — / [] | empty block | EmptyState | same |
| Modal | GPS deny | `#gpsDeny` | `GpsDenyModal` | same |
| Toast | success/error | `.toast` | `LinmToast` | Snackbar |

**States:** loading · ready · checkedIn · saving · empty · gpsDenied · offline  
**OUT:** filter · export · Excel · Face/NFC · supervise · invent report/zones · ERP.* · demoDays · raw alert · fake GPS.

## 4. Copy SSOT

Chấm công · Tuần đường · Chấm công theo định vị · Chưa chấm vào · Đã chấm vào · — · Chấm vào · Báo cáo · 7 ngày gần đây · Đủ công · Nghỉ · Lệch zone · Đang lưu… · Đã chấm vào thành công · Không tải được lịch sử · Không chấm được · Cần bật định vị để chấm công · Mở Cài đặt · Để sau · Chưa có dữ liệu chấm công

**Cấm trên máy:** «bản Gói N» · device watermark · raw `alert`/`confirm` · fake success khi POST fail · demoDays SSOT.

## 5. Brand

Primary `#0C84C0` · hero green dual · surface platform · radius 12–16 · type ≥13/16 · control ≥44/48 · **cấm** M3 tím.

## 6. Signal

Segment idx 1 selected = owner. Hero title flips after POST. Badge color = Status/InZone.

## 7. Pictogram

Segment text-only · badge text · system chevron on row (optional) — **cấm** Material random Icons.Filled / Face glyph P1.

## 8. Motion

Không `/wf-anim`. CTA press · saving disable · toast fade · modal present · list refresh after POST.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-CC-NAV-01 | dual hub entry | **PASS** · segment + BY-URL |
| GAP-MOB-CC-SCR-01 | dual pack | **PASS** · ios+android `ATT-01` |
| GAP-MOB-CC-API-01 | BFF reuse | **PASS** · GET+POST · Step 4b N/A |
| GAP-MOB-CC-EMPTY-01 | live-only | **PASS** · `[]` / «—» · cấm demoDays |
| GAP-MOB-CC-CTA-01 | Pattern B | **PASS** · disabled=saving only |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |

## Handoff

| Field | Value |
|-------|-------|
| reviewUrlIos | `…/cham-cong/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `…/cham-cong/ui/prototype/android/index.html` |
| next | SA-mobile · compact `handoff/design-compact.md` |
