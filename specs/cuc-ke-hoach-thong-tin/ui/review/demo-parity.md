# Demo parity — cuc-ke-hoach-thong-tin (list · Thông tin chung)

Nguồn: `specs/cuc-ke-hoach-thong-tin/ui/prototype/ios/index.html` · `android/index.html` `#sc-cuc-ke-hoach-thong-tin`  
Slash: `/review-demo-design-mobile` · gate `ios-android-demo-parity.md`  
Ngày: 2026-11-19 · task `task_60de8938`  
Hash skip: analy contentHash `sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd` · **cấm** re-scan DemoRoot

## Verdict

**Must đóng** — dual HTML cùng LOOKUP copy · TopBar · phone search PH-02 · cards PH-03 · empty/error PH-04 · pager PH-05 · auth gate.  
`design_confirm` **approve** (autoApprove=ON).

## Must — verified

| Id | Check |
|----|-------|
| GAP-MOB-DEMO-COPY-01 | pageTitle **Thông tin chung** dual same |
| GAP-MOB-DEMO-COPY-02 | search placeholder **Tìm mã / tiêu đề / tuyến** dual |
| GAP-MOB-DEMO-COPY-03 | searchBtn **Tìm** dual |
| GAP-MOB-DEMO-COPY-04 | empty **Không có kế hoạch phù hợp.** dual |
| GAP-MOB-DEMO-COPY-05 | error **Không tải được danh sách kế hoạch.** dual |
| GAP-MOB-DEMO-COPY-06 | retry **Thử lại** · loading **Đang tải…** dual |
| GAP-MOB-DEMO-COPY-07 | card fields code/title/workType/status/route/due/progress dual same sample |
| GAP-MOB-DEMO-COPY-08 | Back→`cuc-ke-hoach` · row→detail · **cấm** `window.alert` |
| GAP-MOB-DEMO-TYPE-01 | title/card title ≥16 · meta/chip **13** · search field ≥16 |
| GAP-MOB-ALIGN-01 | Dual lệch Must **closed** (copy) |
| GAP-MOB-DES-PFX-01 | Board `ios/` · `android/` |
| GAP-TAB-01 | tabs content **none** |
| GAP-DES-DEMO-RESCAN-01 | hash skip · không re-scan demo |
| GAP-MOB-ICON-01 | `#i-search` only · không invent FAB/export glyphs |
| GAP-FILTER-WRAP-02 | phone search · **không** Kind B LinErpListFilterBar |

## Should — OK

| Item | Note |
|------|------|
| Card chrome | iOS radius 14 · Android 20 — chrome OK · copy same |
| Search chrome | iOS 10 · Android pill 28 — chrome OK |
| Surface | iOS `#F2F2F7` · Android `#FFFBFE` card OK |

## DEFER (platform-OK)

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | Device chrome |
| Font | SF Pro | Roboto | platform |
| Back glyph | ‹ | ← | chrome meaning same |

## A11y ids (Maestro)

| Id | Element |
|----|---------|
| `sc-cuc-ke-hoach-thong-tin` / `cuc-ke-hoach-thong-tin` | screen root |
| `page-title` · `nav-back` | chrome PH-01 |
| `search-input` · `search-btn` | PH-02 |
| `list` · `.card` | PH-03 |
| `empty-panel` · `error-panel` · `loading` | PH-04 |
| `pager` · `pager-prev` · `pager-next` · `pager-label` | PH-05 |

## Version meta

skillId=review-demo-design-mobile · generatedAt=2026-11-19T02:05:00.000Z · taskId=task_60de8938 · contentHash=sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd
