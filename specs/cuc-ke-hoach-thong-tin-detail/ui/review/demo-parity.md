# Demo parity — cuc-ke-hoach-thong-tin-detail (sheet · Chi tiết kế hoạch)

Nguồn: `specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html` · `android/index.html` `#sc-cuc-ke-hoach-thong-tin-detail`  
Slash: `/review-demo-design-mobile` · gate `ios-android-demo-parity.md`  
Ngày: 2026-11-18 · task `task_c49cb81c`  
Hash skip: inventory từ control-hint + real-data + PO · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`)

## Verdict

**Must đóng** — dual HTML cùng zones · fields RO · empty/retry · loading · toast · title **Chi tiết kế hoạch**.  
Chrome lệch (back text vs icon · title 17 vs 22 · retry radius) = platform-OK.  
`design_confirm` **approve** (autoApprove=ON).

## Must — verified

| Id | Check |
|----|-------|
| GAP-MOB-DEMO-COPY-01 | Title **Chi tiết kế hoạch** dual same |
| GAP-MOB-DEMO-COPY-02 | Labels **Mã / Tiêu đề / Tuyến / Loại việc / Trạng thái / Hạn / Tiến độ / Đơn vị / Người nhận / Ghi chú** dual |
| GAP-MOB-DEMO-COPY-03 | Values **KH-2026-0012** · **Vá ổ gà QL.1A Km 12+200** · **QL.1A** · **Sửa chữa** · **Đang thực hiện** · **2026-11-30** · **45%** · team · assignee · note dual |
| GAP-MOB-DEMO-COPY-04 | Empty **Không tìm thấy kế hoạch.** · Retry **Thử lại** · Loading **Đang tải…** · toast err dual |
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
| Back chrome | iOS text «Thông tin chung» + chevron · Android icon-only — HIG vs Material |
| Title size | iOS 17 · Android 22 — chrome OK |
| Retry shape | iOS 10 radius · Android pill — Material OK |
| Surface | iOS `#F2F2F7` · Android `#FFFBFE` — platform OK |
| Progress | text `45%` · **cấm** slider dual |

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
| `sc-cuc-ke-hoach-thong-tin-detail` / `data-testid=cuc-ke-hoach-thong-tin-detail` | screen root |
| `field-code` / `field-title` / `field-route` / `field-workType` / `field-status` | RO fields |
| `field-dueAt` / `field-progress` / `field-team` / `field-assignee` / `field-note` | RO fields |
| `empty` / `btn` retry `data-field=errorRetry` | empty + retry |
| `btn-back` | nav back |

## Version meta

skillId=review-demo-design-mobile · skillVersion=2026.08.25.01 · generatedAt=2026-11-18T20:30:00.000Z · taskId=task_c49cb81c · contentHash=sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034
