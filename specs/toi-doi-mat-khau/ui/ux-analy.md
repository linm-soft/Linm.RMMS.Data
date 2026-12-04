# UX analy — toi-doi-mat-khau

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-doi-mat-khau-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi #mePassword → push toi-doi-mat-khau / ME-PASSWORD (DES-MOB-PASSWORD)
  empty form → edit → rules · canSubmit
  Đổi mật khẩu → local validate → POST auth/change-password
    200 → toast · replace toi · session giữ
    fail → formError
  back clean → toi
  back dirty → leave confirm · Ở lại / Rời đi
```

In-page tabs: **none**. Filter: **none**. Export: **none**. TabBar chrome: **không** trên slug này (push từ Tôi).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-PASSWORD `ME-PASSWORD` `#passwordSheet` | Đổi mật khẩu | LargeTitle + back Tôi | TopAppBar + back | save |
| SecureFields ×3 | current / new / again | SecureField + eye | same | showPass shared |
| `#rules` | Policy | rule rows | rule rows | idle/ok/bad |
| `#leave-modal` | Leave dirty | HIG alert style | Material dialog | Ở lại / Rời đi |

## 3. Zone

### DES-MOB-PASSWORD `ME-PASSWORD`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back Tôi | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| Current | Mật khẩu hiện tại | `.secret` | `LinmSecureTextField` | same |
| New | Mật khẩu mới | `.secret` | `LinmSecureTextField` | same |
| Again | Nhập lại… | `.secret` | `LinmSecureTextField` | local only |
| Eye | Hiện/Ẩn | trail | IconButton | same shared |
| Rules | 6 ký tự · digit · khớp | `.rules` | rule rows | same |
| Error | need / mismatch / API | `.error` | Text error | same |
| CTA | Đổi mật khẩu / Đang lưu… | `.btn` | `LinmPrimaryButton` | same |
| Toast | Đã đổi mật khẩu | toast | `LinmToast` | same |
| Leave | Rời khỏi trang? | PhoneFrameConfirm | confirm kit | same |

**States:** empty · editing · invalid · saving · success · fail · leave-confirm · offline  
**OUT:** export · filter · forgot · wire confirm · invent API · gộp me-profile.

## 4. Copy SSOT

Đổi mật khẩu · Mật khẩu hiện tại · Mật khẩu mới · Nhập lại mật khẩu mới · Tối thiểu 6 ký tự · Có ít nhất 1 chữ số · Khớp mật khẩu mới · Hiện mật khẩu · Ẩn mật khẩu · Đổi mật khẩu · Đang lưu… · Đã đổi mật khẩu · Không đổi được mật khẩu · Nhập mật khẩu hiện tại và mật khẩu mới. · Mật khẩu nhập lại không khớp. · Rời khỏi trang? · Thay đổi chưa lưu sẽ bị mất. · Ở lại · Rời đi · Tôi

**Cấm:** watermark process · raw `alert` · fake toast ok · «bản Gói N» · invent policy khác Identity.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 12–16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug này (signal ở parent `toi` hero).

## 7. Pictogram

Back system chevron dual. Eye / eye-off outline trail trên SecureField. Rule check tone green/red — **cấm** `Icons.Filled` Material mặc định.

## 8. Motion

Không `/wf-anim`. Rule tone flip · leave modal · toast auto-dismiss · busy CTA.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-TDMK-NAV-01 | push từ `#mePassword` | **PASS** · back → toi |
| GAP-MOB-TDMK-SCR-01 | dual ME-PASSWORD | **PASS** ios+android |
| GAP-MOB-TDMK-POST-01 | POST Auth | **PASS** · toast + replace |
| GAP-MOB-TDMK-POLICY-01 | 6 + digit + match | **PASS** · mirror Identity |
| GAP-MOB-TDMK-LEAVE-01 | dirty leave | **PASS** · DES copy · kit confirm |
| GAP-MOB-TDMK-PEER-01 | me-profile peer | **PASS** · không overwrite |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | SecureField / rule / CTA / leave / toast | **implement_kit** dual |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:55:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
