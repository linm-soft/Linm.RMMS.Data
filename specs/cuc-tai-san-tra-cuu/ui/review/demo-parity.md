# Demo parity — cuc-tai-san-tra-cuu (list · Tra cứu tài sản)

Nguồn: `specs/cuc-tai-san-tra-cuu/ui/prototype/ios/index.html` · `android/index.html` `#sc-cuc-tai-san-tra-cuu`  
Slash: `/review-demo-design-mobile` · gate `ios-android-demo-parity.md`  
Ngày: 2026-11-19 · task `task_48f9f8f4`  
Hash skip: analy contentHash `sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0` · **cấm** re-scan DemoRoot

## Verdict

**Must đóng** — dual HTML cùng LOOKUP copy · TopBar · phone search PH-02 · cards PH-03 · empty/error PH-04 · pager PH-05 · auth gate.  
`design_confirm` **approve** (autoApprove=ON).

## Must — verified

| Id | Check |
|----|-------|
| GAP-MOB-DEMO-COPY-01 | pageTitle **Tra cứu, thống kê tài sản** dual same |
| GAP-MOB-DEMO-COPY-02 | search placeholder **Tìm mã / loại / tuyến** dual |
| GAP-MOB-DEMO-COPY-03 | searchBtn **Tìm** dual |
| GAP-MOB-DEMO-COPY-04 | empty **Không có tài sản phù hợp.** dual |
| GAP-MOB-DEMO-COPY-05 | error **Không tải được danh sách tài sản.** dual |
| GAP-MOB-DEMO-COPY-06 | retry **Thử lại** · loading **Đang tải…** dual |
| GAP-MOB-DEMO-COPY-07 | card fields code/name/type/route dual same sample |
| GAP-MOB-DEMO-COPY-08 | Back→`cuc-tai-san` · row→detail · **cấm** `window.alert` |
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
| `sc-cuc-tai-san-tra-cuu` / `cuc-tai-san-tra-cuu` | screen root |
| `page-title` · `nav-back` | chrome PH-01 |
| `search-input` · `search-btn` | PH-02 |
| `list` · `.card` | PH-03 |
| `empty-panel` · `error-panel` · `loading` | PH-04 |
| `pager` · `pager-prev` · `pager-next` · `pager-label` | PH-05 |

## Version meta

skillId=review-demo-design-mobile · skillVersion=2026.11.15.2 · feature=cuc-tai-san-tra-cuu · generatedAt=2026-11-19T04:45:00.000Z · taskId=task_48f9f8f4 · contentHash=sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 · design_confirm=approve
