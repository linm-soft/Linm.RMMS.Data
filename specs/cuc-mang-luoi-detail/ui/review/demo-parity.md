# Demo parity — cuc-mang-luoi-detail (sheet · Chi tiết tuyến)

Nguồn: `specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html` · `android/index.html` `#sc-cuc-mang-luoi-detail`  
Slash: `/review-demo-design-mobile` · gate `ios-android-demo-parity.md`  
Ngày: 2026-11-19 · task `task_e3e789c1`  
Hash skip: inventory từ control-hint + real-data + PO · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`)

## Verdict

**Must đóng** — dual HTML cùng zones · fields RO · empty/retry · loading · toast · title **Chi tiết tuyến**.  
Chrome lệch (back text vs icon · title 17 vs 22 · retry radius) = platform-OK.  
`design_confirm` **approve** (autoApprove=ON).

## Must — verified

| Id | Check |
|----|-------|
| GAP-MOB-DEMO-COPY-01 | Title **Chi tiết tuyến** dual same |
| GAP-MOB-DEMO-COPY-02 | Labels **Mã / Tên / Loại tuyến / Cấp đường / Tuyến cha / Ghi chú** dual |
| GAP-MOB-DEMO-COPY-03 | Values **QL.1A** · **Quốc lộ 1A · đoạn Phan Rang** · **Quốc lộ** · **Cấp I** · parent · notes dual |
| GAP-MOB-DEMO-COPY-04 | Empty **Không tìm thấy tuyến.** · Retry **Thử lại** · Loading **Đang tải…** · toast err dual |
| GAP-MOB-DEMO-COPY-05 | Toast in-app · **cấm** `window.alert` |
| GAP-MOB-DEMO-ICON-01 | `#i-chevron-left` dual same `d=` · **cấm** invent icon |
| GAP-MOB-DEMO-TYPE-01 | label **13** · value **≥16** |
| GAP-MOB-ALIGN-01 | Dual zones + copy · Must **closed** |
| GAP-MOB-DES-PFX-01 | Board `ios/` · `android/` |
| GAP-TAB-01 | `tabs: none` · **cấm** invent Tab 5 / segment |
| GAP-TYP-01 | label 13 / value ≥16 |

## Should — OK

| Item | Note |
|------|------|
| Back chrome | iOS text «Mạng lưới» + chevron · Android icon-only — HIG vs Material |
| Title size | iOS 17 · Android 22 — chrome OK |
| Retry shape | iOS 10 radius · Android pill — Material OK |
| Surface | iOS `#F2F2F7` · Android `#FFFBFE` — platform OK |
| Conditional | parent/notes show in UI-ref · runtime ẩn nếu empty |

## DEFER (platform-OK)

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | Device chrome |
| Surface | `#F2F2F7` | `#FFFBFE` | HIG vs M3 |
| Back trailing | text+icon | icon-only | chrome only |
| Home indicator | bar | gesture | chrome only |

## A11y ids (Maestro)

| Id | Element |
|----|---------|
| `sc-cuc-mang-luoi-detail` / `data-testid=cuc-mang-luoi-detail` | screen root |
| `field-code` / `field-name` / `field-kind` / `field-class` | RO fields |
| `row-parent` / `row-notes` | conditional |
| `empty` / `btn` retry `data-field=errorRetry` | empty + retry |
| `btn-back` | nav back |

## Version meta

skillId=review-demo-design-mobile · skillVersion=2026.08.25.01 · generatedAt=2026-11-19T00:30:00.000Z · taskId=task_e3e789c1 · contentHash=sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9
