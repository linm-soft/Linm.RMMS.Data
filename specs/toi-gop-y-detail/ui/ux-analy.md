# UX analy — toi-gop-y-detail

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · PO · DA controlHint + real-data  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước Dev  
**Slash:** `/mobile-ui-ux-analy` · `task_5f18daf9` · `2026-11-19T14:40:00.000Z`  
**Brand tokens:** Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7` · label `#1C1C1E` · muted `#8E8E93`  
**Hash skip:** DA `sha256:tgyd-hint-20261119a` / `sha256:tgyd-real-20261119a` · **cấm** re-scan DemoRoot (`GAP-DES-DEMO-RESCAN-01`)

## 1. IA

```
toi-gop-y (list)  →  row tap id
  → FEEDBACK-DETAIL / DES-MOB-TGYD  (THIS)
       → GET integration/feedbacks/{id}
       → read: screen · body · media+pin · sender · submittedAt · status
       → ticket* + timeline toggle (nếu ticketId)
       → reply block (nếu có)
       → admin (Linm Soft): Copy · Loại bỏ · next/confirm/reply
       → back → toi-gop-y
```

`tabs: none` · `filter: none` · `export: none` · **cấm** invent (`GAP-TAB-01`).

## 2. Màn

| DES / zone | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-TGYD / `#FEEDBACK-DETAIL` | Chi tiết góp ý | back «Góp ý hệ thống» + chevron · title 17 | icon-btn chevron · TopAppBar | admin next / forms |
| Error | Không tải được góp ý. | Text error · hide body | same | back only |
| Confirm form | Xác nhận ticket | in-page fields | same | Xác nhận ticket |
| Reply form | Gửi phản hồi | TextArea + upload | same | Gửi phản hồi |

## 3. Zone

### DES-MOB-TGYD

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Chi tiết góp ý | A `.nav` / `.top-bar` | `LinmTopBar` | same |
| Error | detailFail | A `.state.error` | Text error | same |
| Read | screen/body/meta | A `.field` / `.block` | FieldLabel + Text | same |
| Media | thumbs + pin | A `.shots` | image + pin RO | same |
| Status | badge | A `.badge` | `LinmBadge` | same |
| Ticket | ticket* + timeline | A `.ticket` | Text + list meta | same |
| Reply | reply* | A `.reply` | Text + gallery | same |
| Admin | Copy / Loại bỏ / Primary | A `.admin` | ghost + `LinmPrimaryButton` | same |
| Confirm | form fields | A `#confirmForm` | TextField/Date/TextArea | same |
| Reply form | text + upload | A `#replyForm` | TextArea + `LinmImageUpload` | same |
| Toast | copied / fail / need | D `#toast` | `LinmToast` | same |

**States:** loading · loaded · fail/offline · non-admin RO · admin pending→confirm · confirmed→doing · doing→reply · busy · validation ticketNeed/replyNeed · **cấm** system alert · **cấm** fake 200.

## 4. Copy SSOT

Nhãn dual khớp `ui/design.md` Copy VN · **cấm** invent / lệch iOS↔Android (trừ back: iOS có chữ «Góp ý hệ thống»).

**Cấm trên máy:** watermark · device label · «Có mạng» · fake toast ok · filter chips · citizen · peer feedback overwrite.

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | CTA · tint · badge confirmed/doing |
| Deep | `#086A9A` | accent |
| Success | `#3CB448` | badge done |
| Warn | `#FCB43C` | badge pending |
| Danger | `#F03C30` | badge rejected · error |
| Surface / Card | `#F2F2F7` / `#FFFFFF` | nền / blocks |
| Label / muted | `#1C1C1E` / `#8E8E93` | title / meta |

**Cấm** skin đỏ Ministry / CCCD (`GAP-MOB-BRAND-01`).

## 6. Signal

Không pill mạng · **cấm** tap-cycle «Có mạng» (`AC-D-08`). Admin gate = session Linm Soft (proto `?admin=`).

## 7. Pictogram

| id | Motif | Native |
|----|-------|--------|
| `#i-chevron-left` | `M15 5l-7 7 7 7` | SF `chevron.left` / Material `ArrowBack` |
| `#i-pin` | pin mark trên ảnh | SF `mappin.circle` / Material `Place` |

**Cấm** invent tab icon.

## 8. Motion

Toast fade ~2.4s · form expand · primary busy · timeline collapse · **không** bắt buộc `/wf-anim` ship.

## 9. GAP / Device

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-MOB-TGYD-SCR-01 | web 430 vs native frames | Dual proto + reviewUrl · **PASS** |
| GAP-MOB-TGYD-NAV-01 | back → list | **IN** |
| GAP-MOB-TGYD-ADMIN-01 | admin chrome gated | **IN** |
| GAP-MOB-TGYD-MEDIA-01 | pin RO | **IN** · Dev bind files/marks |
| GAP-MOB-TGYD-PEER-01 | ≠ feedback P1 | **chốt** |
| GAP-DES-DEMO-RESCAN-01 | hash skip | **cấm** re-scan |

## DoR `/mobile-ui-ux-analy`

| § | Status |
|---|--------|
| 1 IA | PASS |
| 2 Màn | PASS |
| 3 Zone | PASS |
| 4 Copy | PASS |
| 5 Brand | PASS |
| 6 Signal | PASS |
| 7 Pictogram | PASS |
| 8 Motion | PASS |
| 9 GAP | PASS |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-19T14:40:00.000Z |
| contentHashPrior | sha256:tgyd-hint-20261119a |
| taskId | `task_5f18daf9` |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=1 -->
