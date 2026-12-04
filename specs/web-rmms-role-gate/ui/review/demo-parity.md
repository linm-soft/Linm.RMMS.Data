# Demo parity — web-rmms-role-gate (ios ↔ android)

| Field | Value |
|-------|-------|
| feature | `web-rmms-role-gate` |
| DemoRoot | `specs/web-rmms-role-gate/ui/prototype` |
| ios | `ios/index.html` |
| android | `android/index.html` |
| skill | `/review-demo-design-mobile` |
| status | `pass` |
| design_confirm | **approve** (autoApprove=ON · Must=0 open) |
| writtenAt | `2026-11-18T13:10:00.000Z` |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |

## Must

| Check | Result | Note |
|-------|--------|------|
| Copy VN dual | **PASS** | body HTML equal sau strip title/meta/style |
| Zone ids RG-00…03d | **PASS** | cùng `data-des-id` |
| CTA «Giao việc xử lý» / Đạt / Không đạt | **PASS** | cùng id `#btnAssign` `#btnPass` `#btnFail` |
| Type label/tab 13 · field ≥16 | **PASS** | `--label:13px` · `--field:16px` · tab 13 |
| Tab pill Android-only fill | **PASS** | transparent dual · **cấm** filled pill |
| Invent `#i-*` / Material Filled lệch | **PASS** | text tab · không invent icon id lệch |
| Device label / watermark Gói | **PASS** | không có trên UI nghiệp vụ |
| Board prefix | **PASS** | `ios/` · `android/` (**GAP-MOB-DES-PFX-01**) |

## Should

| Check | Result |
|-------|--------|
| Chrome HIG vs M3 (font · radius) | OK platform-diff · không lệch hành động |
| Persona board (review only) | OK · ngoài product chrome |

## DEFER

| Item | Note |
|------|------|
| Live native SF↔Material glyphs | Dev bind `LinmTabBar` shared_kit · map §7 ux-analy |

## Open Must

(none)

## Version meta

`skillId=review-demo-design-mobile` · `skillVersion=2026.11.15.2` · `status=pass`
