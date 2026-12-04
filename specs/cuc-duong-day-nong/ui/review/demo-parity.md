# Demo parity — cuc-duong-day-nong

**Slash:** `/review-demo-design-mobile`  
**DemoRoot:** `specs/cuc-duong-day-nong/ui/prototype/{ios,android}/index.html`  
**taskId:** `task_46b16c30` · `2026-11-18T14:45:00.000Z`  
**SSOT:** web HotlinePage · DA hash skip · **cấm** re-scan

## Must

| Check | iOS | Android | Status |
|-------|-----|---------|--------|
| Title **Đường dây nóng** | yes | yes | OK |
| orgTitle **Cục Đường bộ Việt Nam** | yes | yes | OK |
| Label **Hotline:** | yes | yes | OK |
| Number **1900 545 570** · `tel:1900545570` | yes | yes | OK |
| Label **Địa chỉ:** | yes | yes | OK |
| addressValue Ô D20… Hà Nội | yes | yes | OK |
| Primary **Gửi phản ánh, kiến nghị** | yes | yes | OK |
| Hero `bg-hotline.jpg` | yes | yes | OK |
| `#i-chevron-left` cùng `d=` `M15 5l-7 7 7 7` | yes | yes | OK |
| `#i-phone` / `#i-pin` / `#i-pen` cùng motif dual | yes | yes | OK |
| Frame 390×844 / 412×915 | 390×844 | 412×915 | OK |
| Type: label 13 · body ≥16 · title 17 (Android ~20 OK) | yes | yes | OK |
| `tabs: none` · không invent segment | yes | yes | OK |
| Full screen `#sc-cuc-hotline` · `LAY-M4` · không sheet chrome | yes | yes | OK |
| Không watermark / device label / «Có mạng» | yes | yes | OK |
| `data-des-id` DES-MOB-HOTLINE · zones HOT-01…HOT-06 | yes | yes | OK |
| Không form submit / fake dialer success toast | yes | yes | OK |

## Should

| Check | Notes | Status |
|-------|-------|--------|
| `?offline=1` banner reviewer · sheet vẫn mở | dual | OK |
| CTA toast `→ /phan-anh` (proto nav hint) | dual | OK |
| Back toast hub Cục | dual | OK |

## DEFER (platform-OK)

| Item | Notes |
|------|-------|
| Back label «Cục» vs icon-only | HIG vs Material |
| Toast blur vs `#323232` | platform |
| CTA radius 12 vs 24 | platform |
| Nav title 17 vs ~20 | platform |

## Must open

**0**

## Verdict

`/review-demo-design-mobile` **PASS** · đủ điều kiện `design_confirm`.
