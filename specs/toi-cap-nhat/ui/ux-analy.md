# UX analy — toi-cap-nhat

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/toi-cap-nhat-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
toi #meInfo → push toi-cap-nhat / ME-INFO (DES-MOB-INFO)
  GET auth/profile → hydrate · edit → dirty
  Lưu thông tin → validate → dual PUT Auth + RMMS (404 OK)
    ok → toast · replace toi · session giữ
    fail → formError
  back clean → toi
  back dirty → leave confirm · Ở lại / Rời đi
```

In-page tabs: **none**. Filter: **none**. Export: **none**. TabBar chrome: **không** trên slug này (push từ Tôi).

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-INFO `ME-INFO` `#infoSheet` | Cập nhật thông tin | LargeTitle + back Tôi | TopAppBar + back | save |
| TextField ×3 | fullName* / phone / email | LinmTextField | same | edit |
| `#leave-modal` | Leave dirty | HIG alert style | Material dialog | Ở lại / Rời đi |

## 3. Zone

### DES-MOB-INFO `ME-INFO`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back Tôi | LargeTitle / top bar | `LinmLargeTitle` + back | `LinmTopBar` + back |
| FullName | Họ tên | `.field` | `LinmTextField` | same |
| Phone | Điện thoại | `.field` | `LinmTextField` | same · tel |
| Email | Email | `.field` | `LinmTextField` | same · email |
| Error | nameNeed / emailBad / API | `.error` | Text error | same |
| CTA | Lưu thông tin / Đang lưu… | `.btn` | `LinmPrimaryButton` | same |
| Toast | Đã cập nhật thông tin | toast | `LinmToast` | same |
| Leave | Rời khỏi trang? | PhoneFrameConfirm | confirm kit | same |

**States:** loading · hydrated · editing · invalid · saving · success · fail · leave-confirm · offline  
**OUT:** export · filter · map · password · avatar · invent API · gộp me-profile.

## 4. Copy SSOT

Cập nhật thông tin · Họ tên · Điện thoại · Email · Lưu thông tin · Đang lưu… · Đã cập nhật thông tin · Không cập nhật được thông tin · Họ tên bắt buộc. · Email không đúng định dạng. · Rời khỏi trang? · Thay đổi chưa lưu sẽ bị mất. · Ở lại · Rời đi · Tôi

**Cấm:** watermark process · raw `alert` · fake toast ok · «bản Gói N» · invent label ngoài lookup `info.*`.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 12–16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug này (signal ở parent `toi` hero).

## 7. Pictogram

Back system chevron dual. **Không** leading icon trên TextField contact (web plain field).

## 8. Motion

Không `/wf-anim`. Leave modal · toast auto-dismiss · busy CTA.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-TCN-NAV-01 | push từ `#meInfo` | **PASS** · back → toi |
| GAP-MOB-TCN-SCR-01 | dual ME-INFO | **PASS** ios+android |
| GAP-MOB-TCN-GET-01 | GET Auth hydrate | **PASS** · fail→empty |
| GAP-MOB-TCN-PUT-01 | dual PUT | **PASS** · toast + replace · 404 RMMS OK |
| GAP-MOB-TCN-LEAVE-01 | dirty leave | **PASS** · DES copy · kit confirm |
| GAP-MOB-TCN-PEER-01 | me-profile peer | **PASS** · không overwrite |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| kit | TextField / CTA / leave / toast | **implement_kit** dual |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:46:09.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
