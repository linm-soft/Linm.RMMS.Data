# Demo parity — cuc-thong-tin (hub · Info Cục)

Nguồn: `specs/cuc-thong-tin/ui/prototype/ios/index.html` · `android/index.html` `#sc-cuc-thong-tin`  
Slash: `/review-demo-design-mobile` · gate `ios-android-demo-parity.md`  
Ngày: 2026-11-19 · task `task_565ef830`  
Hash skip: analy contentHash `sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba` · **cấm** re-scan DemoRoot

## Verdict

**Must đóng** — dual HTML cùng LOOKUP copy · TopBar · band · 3 HubRow · auth gate · routes.  
`design_confirm` **approve** (autoApprove=ON).

## Must — verified

| Id | Check |
|----|-------|
| GAP-MOB-DEMO-COPY-01 | pageTitle **Thông tin về hệ thống đường bộ** dual same |
| GAP-MOB-DEMO-COPY-02 | rowNet **Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý** dual |
| GAP-MOB-DEMO-COPY-03 | rowNetSub **Tra cứu mạng lưới, danh mục tuyến đường, phạm vi quản lý** dual |
| GAP-MOB-DEMO-COPY-04 | rowWorks **Công trình đường bộ (cầu, hầm, cống...)** dual |
| GAP-MOB-DEMO-COPY-05 | rowWorksSub **Tra cứu thông tin, hiện trạng công trình** dual |
| GAP-MOB-DEMO-COPY-06 | rowMap **Bản đồ số & tra cứu thông tin** dual |
| GAP-MOB-DEMO-COPY-07 | rowMapSub **Bản đồ số, định vị, tra cứu tuyến đường, công trình, điểm hư hỏng** dual |
| GAP-MOB-DEMO-COPY-08 | routes `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` · Back→`cuc` · **cấm** `window.alert` |
| GAP-MOB-DEMO-TYPE-01 | title/row ≥16 · sub **13** |
| GAP-MOB-ALIGN-01 | Dual lệch Must **closed** (copy) |
| GAP-MOB-DES-PFX-01 | Board `ios/` · `android/` |
| GAP-TAB-01 | tabs content **none** |
| GAP-DES-DEMO-RESCAN-01 | hash skip · không re-scan demo |
| GAP-MOB-ICON-01 | RoadMark · BridgeMark · Pin only · không invent |

## Should — OK

| Item | Note |
|------|------|
| Row chrome | iOS 16px radius · Android 20px M3 — chrome OK · copy same |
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
| `sc-cuc-thong-tin` / `cuc-info` | screen root |
| `page-title` · `nav-back` | chrome |
| `band-photo` | decorative band |
| `row-net` · `row-works` · `row-map` | hub rows |
| `row-net-sub` · `row-works-sub` · `row-map-sub` | captions |

## Version meta

skillId=review-demo-design-mobile · generatedAt=2026-11-19T00:00:00.000Z · taskId=task_565ef830 · contentHash=sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba
