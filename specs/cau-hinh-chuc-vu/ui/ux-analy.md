# UX analy — cau-hinh-chuc-vu

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/cau-hinh-chuc-vu-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi #meChucVu → gate isLinmSoftSession
  deny → /web-rmms-role-gate
  OK → cau-hinh-chuc-vu / RG-02 (DES-MOB-CHUC-VU)
    list: search · Thêm · rows (code·name·views·Đã ẩn)
    form: Enable/Default matrix · flags · code/name · Huỷ/Lưu
    Lưu → POST|PUT · reload list · cấm DELETE/export
    Quay lại → toi
```

In-page tabs: **none**. Filter: **search only**. Export: **none**. TabBar chrome: **không** trên slug này (push từ Tôi).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-CHUC-VU `RG-02` `#chucVuPage` | Cấu hình chức vụ | LargeTitle + back Quay lại | TopAppBar + back | list↔form |
| `#listPane` | Danh sách | search + Thêm + rows | same | search/add/row |
| `#formPane` | Thêm / Sửa | form sections | same | save/cancel |
| `#formError` / `#listError` | Lỗi | inline | inline | — |

## 3. Zone

### DES-MOB-CHUC-VU `RG-02`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + Quay lại | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| Search | Tìm chức vụ | search | search field | same |
| Add | Thêm chức vụ | primary | `LinmPrimaryButton` | same |
| Rows | code · name · caption · badge | list row | pressable | same |
| Enable/Default | view matrix | checkbox + radio | form section | same |
| Flags | route · access · active | checkbox / picker | toggle + picker | same |
| Code/Name | Mã / Tên | text | TextField | same · code create-only |
| Error | need* / API | `.error` | Text error | same |
| CTA | Lưu / Huỷ | primary / ghost | Primary + ghost | same |

**States:** gate-deny · loading · list · empty · list-error · form-create · form-edit · invalid · saving · save-ok · save-fail · offline  
**OUT:** DELETE · export · filter chips · Master CRUD · invent API · gộp peers.

## 4. Copy SSOT

Cấu hình chức vụ · Tìm chức vụ · Mã hoặc tên · Quay lại · Thêm chức vụ · Đang tải… · Chưa có chức vụ · Không tải được danh sách · Đã ẩn · Enable · Default · Bắt buộc xác nhận đoạn tuyến · Cho phép truy cập dữ liệu nhân sự · Loại truy cập · None · PhongBan · VanPhong · Khu · Org · System · Hoạt động · Mã · Tên · Lưu · Huỷ · Đang lưu… · Nhập tên chức vụ. · Nhập mã chức vụ. · Chọn view mặc định. · Chọn loại truy cập dữ liệu. · Không lưu được chức vụ.

**Cấm:** watermark process · raw `alert` · fake list · «bản Gói N» · DELETE copy · export copy.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 12–16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug này (signal ở parent `toi` hero).

## 7. Pictogram

Back system chevron dual. Search field system. Checkbox / radio brand accent. Badge «Đã ẩn» caption muted. Picker chevron — **cấm** `Icons.Filled` Material mặc định.

## 8. Motion

Không `/wf-anim`. List↔form swap · busy CTA · inline error show · optional toast after save.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-CV-NAV-01 | push từ `#meChucVu` · gate | **PASS** · back → toi · deny → role-gate |
| GAP-MOB-CV-SCR-01 | dual RG-02 | **PASS** ios+android |
| GAP-MOB-CV-API-01 | init-data + GET/POST/PUT | **PASS** · Mobile.Bff |
| GAP-MOB-CV-KIT-01 | matrix + fields | **PASS** · implement_kit dual · cấm raw alert |
| GAP-F-CV-02 | DELETE/export OUT | **PASS** · không CTA |
| GAP-F-CV-03 | titleGroup/packageHint carry | **PASS** · hidden PUT |
| GAP-F-CV-04 | peer Master job-title | **PASS** · không gộp |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | search/list/form/CTA/error | **implement_kit** dual |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:25:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
