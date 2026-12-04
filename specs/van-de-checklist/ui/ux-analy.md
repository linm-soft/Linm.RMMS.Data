# UX analy — van-de-checklist

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/van-de-checklist-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
van-de btnChecklist → /van-de/checklist · INC-CFG (DES-MOB-INC-CFG)
  assetSearch → pick → GET checklist
  tabs (>1) · checklist EditRow · Thêm tab/line
  draft → checklist-confirm (Lưu/Hủy) → reload
  Admin xóa · non-admin hide · fail banner
  Quay lại → van-de
```

In-page tabs: **catalog tabs only** (template). Filter: **none** (asset search ≠ filter). Export: **none**. Toolbar: **none**. TabBar chrome: **không** trên slug (push từ van-de).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-INC-CFG `INC-CFG` `#incCfgPage` | Mẫu kiểm tra theo loại tài sản | LargeTitle + back | TopAppBar + back | pick↔catalog↔confirm |
| `#assetSearch` / pick | Tìm / chọn loại TS | search + list | same | pick |
| `#tabs` / `#checklist` | Tab · hạng mục | Segment + EditRow | same | CRUD |
| `#checklist-confirm` | Lưu / Xóa? | confirm block | same | Lưu/Hủy |
| `#errorBanner` | Lỗi | banner | banner | — |

## 3. Zone

### DES-MOB-INC-CFG `INC-CFG`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| Asset | Tìm · pick rows | search + list | search + ListRow | same |
| Hint/Load | Chọn… / Đang tải… | caption | Caption | same |
| Tabs | tab.name | Segment | SegmentedControl | TabRow |
| Checklist | show · name · actions | EditRow | row + Checkbox | same |
| Add | Thêm tab / hạng mục | Secondary / Primary | Buttons | same |
| Confirm | name + Lưu/Hủy | confirm | TextField + CTA | same |
| Error | Không lưu được. | Banner | Banner | same |

**States:** idle-pick · searching · loading · catalog · empty-tabs · draft-confirm · saving · save-ok · save-fail · offline · non-admin  
**OUT:** export · filter chips · typed Kind A–G · invent API · gộp van-de-moi ticks.

## 4. Copy SSOT

Mẫu kiểm tra theo loại tài sản · Tìm loại tài sản · Chọn loại tài sản. · Đang tải mẫu… · Chưa có tab. Thêm tab để bắt đầu. · Hiện · Sửa · Xóa · Lên · Xuống · Thêm tab · Thêm hạng mục · Lưu hạng mục này? · Xóa hạng mục này? · Lưu · Hủy · Không lưu được.

**Cấm:** watermark process · raw `alert` · fake catalog · export copy · Kind A–G invent.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 12–16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug (entry signal ở parent `van-de` `btnChecklist`).

## 7. Pictogram

Back system chevron dual. Search field system. Checkbox brand accent. Danger Xóa text/action — **cấm** `Icons.Filled` Material mặc định.

## 8. Motion

Không `/wf-anim`. Pick→catalog swap · confirm slide-in · busy CTA · banner show.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-VDC-NAV-01 | push từ van-de · back | **PASS** · dual proto |
| GAP-MOB-VDC-PICK-01 | search + fold VN · top 8 | **PASS** · proto interactive |
| GAP-MOB-VDC-CAT-01 | tabs/lines edit | **PASS** · inventory khớp CH |
| GAP-MOB-VDC-DEL-01 | Admin delete | **PASS** · hide `?admin=0` · SA/Dev JWT |
| GAP-MOB-VDC-DUAL-01 | dual + reviewUrl | **PASS** · closed |
| GAP-MOB-VDC-WIRE-01 / API-01 | same BFF | → SA/Dev |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | search/list/segment/edit/confirm | **implement_kit** dual |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T09:45:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 -->
