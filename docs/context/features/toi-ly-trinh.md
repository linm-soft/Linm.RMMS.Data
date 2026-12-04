# Tôi · Lý trình của tôi — Feature Context (mobile · web `/toi/ly-trinh`)

> **Slug:** `toi-ly-trinh` · **Module:** WebRmmsMe → native dual · **Phase:** web-mobile-to-native  
> **Status:** CTX analy · **sourceKind:** MFE `MyChainagePage` · BY-URL `/toi/ly-trinh`  
> **Kind:** **sheet** — RO hiện tại + lịch sử xác nhận · CTA → sibling `xac-nhan-tuyen` · **cấm** typed CRUD / ERP.*  
> **Sources:** `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/MyChainagePage.tsx` · `services/auth/roleGate.ts` · `lookupStatic.ts` · `specs/_web-mobile-to-native/URL-MAP.md` · `BY-URL.md`  
> **Demo:** N/A (web page live = zone SSOT) · zone `ME-CHAINAGE` · `data-phone-frame=430`  
> **API host:** `{BffPrefix}=mobile-bff/api/v1` · `GET auth/profile` (+ `AuthProfileEnrichMiddleware` `segments` / `confirmations`) · **cấm invent** · **cấm ERP.***  
> **Parent:** slug `toi` (`#meChainage` → đây) — **không** gộp artifact shell

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Xem lý trình hiện tại (segments) + lịch sử xác nhận · CTA **Cập nhật lý trình** → sibling xác nhận tuyến |
| Persona | Staff đã login (shell Tôi) · có/không có span |
| App hiện có | Web MFE `/toi/ly-trinh` live · native **chưa** pack |
| DoD | Dual SwiftUI + Compose · kit LargeTitle / section card / ListRow text / PrimaryButton · GET `auth/profile` · bind `segments` + `confirmations` |
| Align | Native only · **cấm** `mfeStdUrl` · format span = web `spanLine` (`{tên} - Km {cột} + {mét}m` · range ` – `) |
| Parent nav | Back → `toi` |
| Sibling write | `xac-nhan-tuyen?cap-nhat=1` — **không** POST trên slug này |

## 2. Design / UI (`ME-CHAINAGE`)

| Zone / id | Copy VN | Ghi |
|-----------|---------|-----|
| root | Lý trình của tôi | shell title · `data-zone=ME-CHAINAGE` |
| `#currentCard` / `.title` | Lý trình hiện tại | section |
| `data-field=segment` | span line | `routeCode` · `kmFrom` · `kmTo` · format `spanLine` |
| `#noSpan` | Chưa có tuyến và lý trình. | empty segments |
| `#historyCard` / `.title` | Lịch sử xác nhận | section |
| `data-field=confirmation` | `confirmedAt` + meta span | `isManager && !routeCode` → «Xác nhận quản lý, không tuyến» |
| `#noHistory` | Chưa có lần xác nhận. | empty confirmations |
| `data-field=chainage.update` | Cập nhật lý trình | PrimaryButton → `/xac-nhan-tuyen?cap-nhat=1` |

**Không** trên web UI (cấm invent ship): filter · search · export · edit km inline · map · GPS snap · POST route-confirm trên slug này.

## 3. API (cấm invent)

| Method | `{BffPrefix}` path | Downstream / enrich | Ghi |
|--------|--------------------|---------------------|-----|
| GET | `auth/profile` | Auth NuGet `GetProfile` + `AuthProfileEnrichMiddleware` ← RMMS `GET api/v1/integration/users/me` | inject `segments` · `confirmations` · gate flags |
| POST | `integration/users/me/route-confirm` | URL-MAP sibling `xac-nhan-tuyen` | **OUT** slug này — chỉ nav |

DTO bind (enrich):

| Field | Type | UI |
|-------|------|-----|
| `segments[].routeCode` | string | span name/code |
| `segments[].kmFrom` / `kmTo` | number | format chainage |
| `confirmations[].confirmedAt` | ISO string | `vi-VN` datetime |
| `confirmations[].routeCode` · `kmFrom` · `kmTo` | string? / number? | span meta |
| `confirmations[].isManager` | bool | manager copy khi không route |

## 4. Action tree

Xem `specs/_data-analy/toi-ly-trinh-action-tree.md`.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-F-TLT-01 Format span | Native mirror web `spanLine` / `chainageStampText` — **cấm** invent format khác |
| GAP-F-TLT-02 Update CTA | Nav sibling `xac-nhan-tuyen` + `cap-nhat=1` — **cấm** wire POST trên slug |
| GAP-F-TLT-03 Empty | Empty copy web — **cấm** mock segments |
| GAP-F-TLT-04 Manager row | `isManager && !routeCode` → copy «Xác nhận quản lý, không tuyến» |

## 6. Cấm

- ERP.WebService / Domains/Master · invent `GET ly-trinh` RMMS  
- WebView HTML MFE · `mfeStdUrl` · `yarn start:std`  
- POST route-confirm / GIS chainage trên turn này  
- Gộp shell `toi` / sibling `xac-nhan-tuyen` / `toi-*` vào pack  
- `UIAlert` / `AlertDialog` raw  

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T08:10:51.239Z` |
