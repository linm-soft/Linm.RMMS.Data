# PO — requirement — cuc-duong-day-nong (mobile)

| Field | Value |
|-------|-------|
| feature | `cuc-duong-day-nong` |
| title | Đường dây nóng |
| packKind | **`sheet`** (PO confirm · URL-MAP · static) |
| changeScope | `new_page` (native) · web HotlinePage live |
| lane | `mobile` |
| status | `confirmed` |
| skillId | `agent-po-mobile` |
| skillVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| workflowVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| versionGate | `ok` · analy skill/rules/hash khớp STATUS |
| contentHash | `sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002` |
| writtenAt | `2026-11-18T14:30:00.000Z` |
| demo | **N/A** · hash skip · **cấm** re-scan DemoRoot (**GAP-PO-DEMO-RESCAN-01**) |
| formPattern | **N/A** (static sheet · no form submit on owner) |
| mfe | web peer `Linm.Web.RMMS.Mobile` · **cấm** mfeStdUrl native |
| mfeStdRoute | `/cuc/duong-day-nong` (web peer only) |
| mfeStdUrl | — |
| productRoute | hub `cuc` → door hot → `#sc-cuc-hotline` |
| be | `Linm.RMMS.WebService` · **api none** · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · **none** trên slug |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| analy | `specs/_data-analy/cuc-duong-day-nong-{control-hint,real-data,bff-endpoints,action-tree}.md` · status=done · hash skip |
| context | `docs/context/features/cuc-duong-day-nong.md` · **PO created** |
| taskId | `task_f798c372` |
| priorAnalyTask | `task_e3f8a3d9` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / `yarn start:std` / build ở PO |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |

> **HARD:** 1 action = 1 feature · **cấm** AC Lưu/submit `phan-anh` trên slug này · **cấm** invent hotline API · **cấm** mock số ≠ `1900 545 570` · **cấm** watermark/process · dual copy `#i-*` · typography label **13** / field ≥**16**.

## 1. Goal / persona / DoD

| | |
|--|--|
| Goal | Native sheet «Đường dây nóng»: hero + org + hotline dial + địa chỉ + CTA phản ánh · khớp web HotlinePage / LOOKUP_STATIC · offline mở được. |
| Persona | Công chúng / người dùng app public Cục · từ hub `cuc`. |
| Entry | Hub `cuc` door «Đường dây nóng» → `/cuc/duong-day-nong` · `#sc-cuc-hotline` · `LAY-M4`. |
| DoD | Màn mở = copy static đúng · tap số → OS `tel:1900545570` · CTA → `phan-anh` · Back → hub `cuc` · không GET list · dual iOS/Android. |
| Out | Form phản ánh / POST incident · invent API · Grid/Report · ERP.* · demoItems SSOT · gộp sibling AC. |

## 2. packKind confirm

| | |
|--|--|
| packKind | **`sheet`** (PO confirm · analy + URL-MAP) |
| Kind UI | Static public sheet · phone ≤430 · Android 1-1 |
| Grid AC Kind B | **N/A** |
| Report AC | **N/A** |
| formPattern | **N/A** · no dirty form |

## 3. changeScope `new_page`

| Area | Current | New (this mobile PO) |
|------|---------|----------------------|
| Web | `HotlinePage.tsx` live · `/cuc/duong-day-nong` | **giữ** peer SSOT copy |
| Native | gap (sameMobile=no) | **new_page** iOS + Android sheet |
| API | URL-MAP api — | **giữ** none · **cấm** invent |
| CTA mail | → `/phan-anh` | nav reuse · sibling `pending_confirm` · **cấm** auto start |
| CTX | missing | **PO tạo** `docs/context/features/cuc-duong-day-nong.md` |

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-duong-day-nong.md` | feature P0 · **PO created** |
| DEM | — | **N/A** · web SSOT · **cấm** crawl DemoRoot |
| DI | — | no Excel |
| DA-01 | `specs/_data-analy/cuc-duong-day-nong-control-hint.md` | controlHint · done · hash skip |
| DA-02 | `specs/_data-analy/cuc-duong-day-nong-real-data.md` | §A+§B PASS · §D/E none |
| DA-03 | `specs/_data-analy/cuc-duong-day-nong-bff-endpoints.md` | BFF **none** |
| DA-04 | `specs/_data-analy/cuc-duong-day-nong-action-tree.md` | owner + sibling pending_confirm |
| UI | iOS · Android · web peer HotlinePage | native + phone web |
| BE | `Linm.RMMS.WebService` | **cấm ERP.*** |

## 5. Screens / zones + action-tree

| id | productRoute / zone | Pattern | FormMode | Actions (this slug) | share/reuse |
|----|---------------------|---------|----------|---------------------|-------------|
| HOT-00 | phone ≤430 · `#sc-cuc-hotline` · `LAY-M4` | Full sheet | none | frame · dual copy | — |
| HOT-01 | bandHot | Image full-bleed | none | show hero `bg-hotline.jpg` | this feature |
| HOT-02 | orgTitle | Text ≥16 | none | show LOOKUP `org` | this feature |
| HOT-03 | hotlinePill | PhoneLink · label 13 / num ≥16 | none | dial `tel:1900545570` | same-slug · **cấm** enqueue |
| HOT-04 | addressPill | Text · label 13 / body ≥16 | none | show address + addressValue | this feature |
| HOT-05 | btnMail | PrimaryButton / NavLink | none | push `/phan-anh` | reuse `phan-anh` · pending_confirm |
| HOT-06 | navBack | BackButton chrome | none | pop hub `cuc` | reuse `cuc` · **cấm** enqueue |

**tabs:** `none` (1 surface sheet).  
**reviewUrl** = Design tạo `specs/cuc-duong-day-nong/ui/prototype/{ios,android}/index.html`.  
**peerStdUrl** = — (native · web peer route `/cuc/duong-day-nong` cite only).  
**DES-GRID / Excel** = **N/A** sheet.

### Action-tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-duong-day-nong` | Door + static sheet + tel | **this turn** |
| `phan-anh` | CTA mail only | **pending_confirm** · **cấm** auto start (GAP-MOB-ACT-06) |
| tel / static / back | same-slug chrome | **không** enqueue (GAP-MOB-ACT-07) |

## 6. Grid / Report AC

| AC id | Rule | Pass |
|-------|------|------|
| AC-GRID-KIND-B | Kind B toolbar / DES-GRID | **N/A** packKind sheet |
| AC-RPT | Report AC Lin* | **N/A** |

## 7. Sheet / behavior AC

| AC id | Rule | Pass |
|-------|------|------|
| AC-HOT-01 | Appear: render org + hotline + address + hero · **không** GET list / BFF | static |
| AC-HOT-02 | Copy SSOT: org «Cục Đường bộ Việt Nam» · số `1900 545 570` · địa chỉ Ô D20… Hà Nội · CTA «Gửi phản ánh, kiến nghị» | LOOKUP_STATIC + page |
| AC-HOT-03 | Tap hotline → OS dialer `tel:1900545570` · **cấm** fake toast success | OS |
| AC-HOT-04 | Tap CTA → deep-link / push feature `phan-anh` (`/phan-anh`) · **cấm** AC form submit trên owner | action-tree |
| AC-HOT-05 | Back → hub `cuc` | chrome |
| AC-HOT-06 | Icons chỉ Phone / Pin / Pen (web cite) · **cấm** invent glyph | control-hint |
| AC-HOT-07 | Offline: sheet vẫn mở (static) | tech offline=yes |
| AC-HOT-08 | **Cấm** invent `GET/POST …/hotline` · **cấm** demoItems làm SSOT · **cấm** mock số khác | real-data |
| AC-HOT-09 | Dual iOS/Android cùng zone `#sc-cuc-hotline` / copy VN | parity |
| AC-HOT-10 | `phan-anh` chưa native: CTA vẫn route đúng slug · blocker theo feature đó · **không** block DoD hotline | sibling |

## 8. Device AC (mobile HARD)

| AC id | Rule | Pass |
|-------|------|------|
| AC-DEV-01 | Typography: label/tab **13** · field/body ≥**16** | hotline/address pills |
| AC-DEV-02 | Phone frame ≤430 · dual iOS/Android copy (`#i-*`) | 1-1 |
| AC-DEV-03 | GPS deny: **N/A** · offline: sheet mở · dialer fail → OS UI | control-hint |
| AC-DEV-04 | Leave dirty: **N/A** (static · no form) | — |
| AC-DEV-05 | Fail / dialer unsupported → **cấm** native alert toast giả success · OS handle | toast/OS |
| AC-DEV-06 | **Cấm** watermark/process «bản Gói N» · **cấm** tap cycle device label «iPhone» | GAP-DEV-MOB-PLACEHOLDER-01 |
| AC-DEV-07 | Signup / account-delete: **N/A** (không signup) | — |
| AC-DEV-08 | Phone dialer P1 · iOS/Android `tel:` | tech factors |

## 9. ControlHint inventory (copy analy · hash skip)

| uiField | screen | controlHint | notes |
|---------|--------|-------------|-------|
| bandHot | HOT-01 | Image | `bg-hotline.jpg` · LinmHeroImage |
| orgTitle | HOT-02 | Text | LOOKUP `org` · ≥16 |
| hotlineLabel | HOT-03 | Text | LOOKUP `hotline` · label 13 |
| hotlineNumber | HOT-03 | PhoneLink | `1900 545 570` · tel: |
| hotlineIcon | HOT-03 | Icon | Phone white · reuse web |
| addressLabel | HOT-04 | Text | LOOKUP `address` · label 13 |
| addressValue | HOT-04 | Text | LOOKUP `addressValue` · ≥16 |
| addressIcon | HOT-04 | Icon | Pin · reuse web |
| btnMail | HOT-05 | PrimaryButton / NavLink | LOOKUP `mail` → phan-anh |
| mailIcon | HOT-05 | Icon | Pen · reuse web |
| navBack | HOT-06 | BackButton | pop `cuc` |

## 10. Leave / alert

| Surface | Rule |
|---------|------|
| HOT-* static | không dirty · không LeaveConfirm |
| Dialer / OS | OS UI · **cấm** native fake success alert |
| CTA sibling | route only · toast/blocker thuộc `phan-anh` |

## 11. FormMode ↔ API

| Mode | API | Notes |
|------|-----|-------|
| Sheet RO | **none** | static LOOKUP + page const |
| Tel | OS `tel:1900545570` | derived · không BFF |
| CTA mail (cite) | sibling `phan-anh` · URL-MAP `POST /incident/incidents` | **cite only** · không bind trên slug |

**Cấm** invent hotline endpoints · ERP.* · web-bff.

## 12. UNCLEAR / GAP

| id | Status |
|----|--------|
| UNCLEAR-* | **none** |
| sibling | `phan-anh` pending_confirm · board confirm wire · **cấm** auto start |
| CTX | created this role · path STATUS updated |

## 13. Handoff → Design

| Packet | Value |
|--------|-------|
| changeScope | `new_page` · hash skip · **cấm** re-scan demo |
| packKind | **`sheet`** · Grid/Report **N/A** · formPattern **N/A** |
| zones | HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4` |
| phone | ≤430 · Android 1-1 · typography 13/16 |
| controlHint | §9 + analy abs paths |
| Leave | N/A static |
| peerStdUrl | — · web peer `/cuc/duong-day-nong` |
| reviewUrl | Design: `ui/prototype/ios/index.html` + `ui/prototype/android/index.html` |
| Device AC | §8 |
| real-data | §A+§B PASS · offline yes · map/progress none |
| next | `/agent-design-mobile` (khi tới lượt) · **GAP-PKT-ROLE-01** stop đây |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| autoApprove | ON · e2eQa queued QA only |

## 14. Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:30:00.000Z |
| contentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
| sources | control-hint · real-data · action-tree · data_analy-compact · HotlinePage cite |
