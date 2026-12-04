# UX analy — toi-gop-y

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-gop-y-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi #meFeedback → push toi-gop-y / FEEDBACK-LIST (DES-MOB-FEEDBACK-LIST)
  GET integration/feedbacks → cards / empty / error
  chip status → refetch GET + status=
  CTA Gửi góp ý mới → toi-gop-y-moi
  row tap → toi-gop-y-detail /:id
  back → toi
```

In-page tabs: **none**. Filter: **status chips**. Export: **none**. TabBar chrome: **không** trên slug này (push từ Tôi).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-FEEDBACK-LIST `FEEDBACK-LIST` | Góp ý hệ thống | LargeTitle + back | TopAppBar + back | primary + chips |
| `#btnNew` | Gửi góp ý mới | primary | primary | → moi |
| `#statusFilter` | Filter | H-scroll chips | H-scroll chips | refetch |
| `#feedbackList` | List cards | scroll | scroll | → detail |

## 3. Zone

### DES-MOB-FEEDBACK-LIST `FEEDBACK-LIST`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| CTA | Gửi góp ý mới | `.btn` `#btnNew` | `LinmPrimaryButton` | same |
| Filter | 6 chips | `.filters` `#statusFilter` | chip / filter kit | same |
| Loading | Đang tải… | `.meta` | Text / busy | same |
| Error | Không tải được… | `.error` | error / `LinmToast` | same |
| Empty | Chưa có góp ý. | EmptyChrome | `EmptyChromeView` | `EmptyChrome` |
| Card | title · badge · meta · datetime | `.card` `data-field=feedback` | `LinmCard` / `LinmListRow` | same |
| Badge status | statusLabel | `.badge` | `LinmBadge` | same |

**States:** loading · ready · empty · error · filtering · leave N/A  
**OUT:** search textbox · export · body/media/timeline · invent `nhan-dan/gop-ys` · overwrite peer `feedback`.

## 4. Copy SSOT

Góp ý hệ thống · Gửi góp ý mới · Tất cả · Chờ xác nhận · Đã xác nhận · Đang thực hiện · Đã thực hiện · Loại bỏ · Đang tải… · Không tải được danh sách góp ý. · Chưa có góp ý. · Người gửi: · Tên ticket: · Số ticket: · Dự kiến hoàn thành: · Ghi chú: · `—`

**Cấm trên máy:** search placeholder · export · «bản Gói N» · watermark process · raw `alert` · citizen copy nhầm.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 16 · chip selected fill primary · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug này (signal ở parent `toi` `#meFeedback`).

## 7. Pictogram

Back system chevron dual. CTA primary text — **cấm** `Icons.Filled` Material invent. Badge status color theo lookup (pending/warn · done/success · rejected/danger).

## 8. Motion

Không `/wf-anim`. Chip tap active state · list refresh busy · row press opacity. Toast only nếu Dev reuse error toast.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-F-TGY-01 | status chips | **PASS** · static FEEDBACK_LOOKUP |
| GAP-F-TGY-02 | BE search · UI không | **PASS** · **cấm** invent search |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** `FEEDBACK-LIST` ios+android |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | CTA / chip / card / badge | **implement_kit** dual |
| GAP-MOB-ACT-07 | no typed CRUD | **PASS** · list + filter + nav only |
| peer feedback | P1 sheet | **PASS** · không overwrite |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T15:30:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
