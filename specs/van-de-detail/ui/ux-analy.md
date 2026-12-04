# UX analy — van-de-detail · `/mobile-ui-ux-analy`

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| packKind | `sheet` → full screen `#INC-D` |
| changeScope | `new_page` |
| status | **PASS** |
| dual | ios + android |
| updatedAt | `2026-11-20T11:20:00.000Z` |

## §1 Goal / job

1 action: **Chi tiết sự cố** — open id → bind hero/rows/photos → peer nav (Trao đổi / Ước lượng / Giao việc) → Đóng (+ note). **Không** list/create/chat form.

## §2 Information architecture

| Zone | Role | Notes |
|------|------|-------|
| `#INC-D` / `DES-MOB-INC-DETAIL` | Owner | owns chrome «Chi tiết sự cố» |
| `#hero` | Identity | code + status badge |
| `#rows` | Detail fields | type…result · GPS chip |
| `#detail.photos` | Media RO | gallery · pins |
| `#entry.chatIcon` · `#peer.estimate` · `#assignCta` | Peer nav | assign roleCaps |
| `#close.note` · `#detail.close` | Close | POST · open only |
| `#loadError` / `#empty404` | Fail / empty | banner+retry · back |
| filter / tabs / export | **none** | |

## §3 Hierarchy

1. Title chrome «Chi tiết sự cố» + back → van-de  
2. Hero code + status  
3. Rows (type → GPS → discoverer → phone → when → checks/desc/result)  
4. Photos gallery RO  
5. Peer CTA grid  
6. Close note + Primary  

## §4 Interaction

| Action | Result |
|--------|--------|
| Open `/van-de/:id` | GET bind · loading → content |
| GET fail | banner + Retry · **cấm** mock SSOT |
| Tap GPS | → `van-de?view=map&focus=` · no embed map |
| No GPS | chip «Chưa có định vị» · **cấm** fake coords |
| Tap phone | tel: link |
| Trao đổi | → `van-de-trao-doi?id=` |
| Ước lượng | → `uoc-luong?incidentId=` |
| Giao việc | roleCaps → `cong-viec?…&mode=assign` · else disabled |
| Đóng | POST close · toast · disable · refresh badge |
| Close fail | toast fail · **cấm** fake 200 |
| Back | → van-de |

## §5 Pattern B (validation)

| Rule | UI |
|------|-----|
| Close when already closed | CTA disabled |
| Close offline / fail | toast · keep open |
| Assign without caps | `#assignCta` disabled |
| GET fail | banner only — no fake rows |

## §6 Empty / error / loading

| State | Copy / UI |
|-------|-----------|
| loading | Đang tải… |
| GET fail | Không tải chi tiết. Thử lại. |
| 404 | Không tìm thấy sự cố. |
| close OK | Đã đóng sự cố |
| close fail | Không đóng được. Thử lại. |
| GPS off | Chưa có định vị |

## §7 Accessibility / dual

- Tap ≥44 · label 13 / value ≥16 · Primary 16–17  
- iOS chevron+label **Vấn đề** · Android icon-only back — parity OK  
- Icon `#i-*` motif SSOT · **cấm** lệch path dual  
- Phone ≤430 design width · frames 390 / 412  

## §8 Device

GPS read-only · Camera no write (gallery RO) · Offline = banner + close blocked · Map none (focus parent) · JWT BFF · Dual — PASS Design AC (AC-01…10).

## §9 Gaps → SA/Dev

| GAP | Owner |
|-----|-------|
| GAP-MOB-VDD-DUAL-01 | **closed** (Design) |
| GAP-MOB-VDD-ROLE-01 | Dev (close/assign roleCaps) |
| GAP-MOB-VDD-GPS-01 | Dev (no fake coords) |
| GAP-MOB-VDD-DATA-01 / CLOSE-01 / PEER-01 / WIRE-01 | SA/Dev |

## Version meta

| skillId | skillVersion |
|---------|--------------|
| agent-design-mobile · mobile-ui-ux-analy | 2026.11.18.1 |
