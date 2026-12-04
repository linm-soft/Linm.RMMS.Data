# PO Requirement — toi-ly-trinh (mobile · sheet)

| | |
|---|---|
| feature | `toi-ly-trinh` |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | native dual (iOS + Android) · **cấm** mfeStdUrl / WebView |
| parent | `toi` · `#meChainage` · back only |
| sibling write | `xac-nhan-tuyen?cap-nhat=1` · **không** POST trên slug này |
| demo | **N/A** · zone web `ME-CHAINAGE` |
| BFF | `GET mobile-bff/api/v1/auth/profile` (+ enrich `segments` / `confirmations`) · **cấm ERP.*** · **cấm invent** `ly-trinh` |
| taskId | `task_718a426b` |
| prior | data_analy `confirmed` · hash skip · control-hint + real-data |

## 1. Goal / DoD

Staff (shell Tôi) mở **Lý trình của tôi** → thấy **lý trình hiện tại** (segments) + **lịch sử xác nhận** từ profile enrich thật · CTA **Cập nhật lý trình** chỉ **nav** sibling · dual kit iOS/Android.

**DoD (PASS khi):**
1. Screen `/toi/ly-trinh` · zone `ME-CHAINAGE` · LargeTitle + 2 section cards + primary CTA.
2. Bind GET `auth/profile` → `segments[]` / `confirmations[]` · empty copy đúng · fail → toast · **không** mock.
3. Span format mirror web `spanLine` (**GAP-F-TLT-01**).
4. CTA → `xac-nhan-tuyen?cap-nhat=1` · **không** POST trên slug (**GAP-F-TLT-02**).
5. Appear/resume refresh profile (sau sibling confirm).
6. Back → parent `toi` · **không** gộp shell / sibling vào pack này.

## 2. Screens / zones

| Screen id | Route | Zone | Chrome |
|-----------|-------|------|--------|
| `ME-CHAINAGE` | `/toi/ly-trinh` | `data-zone=ME-CHAINAGE` | LargeTitle «Lý trình của tôi» · scroll · 2 cards · primary CTA · system back |

### Layout (1 surface)

1. **Card — Lý trình hiện tại** (`data-field=segment`)
   - SectionTitle «Lý trình hiện tại»
   - 1..N dòng `segment.line` **hoặc** empty «Chưa có tuyến và lý trình.» (`#noSpan`)
2. **Card — Lịch sử xác nhận** (`data-field=confirmation`)
   - SectionTitle «Lịch sử xác nhận»
   - 1..N row (`confirmation.when` + `confirmation.meta`) **hoặc** empty «Chưa có lần xác nhận.» (`#noHistory`)
3. **CTA** `data-field=chainage.update` — Button primary «Cập nhật lý trình»

### Field inventory (controlHint)

| id | VN | controlHint | Required | Source |
|----|----|-------------|----------|--------|
| pageTitle | Lý trình của tôi | LargeTitle | * | shell |
| currentTitle | Lý trình hiện tại | SectionTitle | * | static |
| segment.line | span format | Text | * | `segments[]` · `spanLine` |
| noSpan | Chưa có tuyến và lý trình. | Text empty | * | segments.length=0 |
| historyTitle | Lịch sử xác nhận | SectionTitle | * | static |
| confirmation.when | datetime | Text datetime | * | `confirmations[].confirmedAt` · `vi-VN` |
| confirmation.meta | span / manager | Text | * | span **hoặc** «Xác nhận quản lý, không tuyến» |
| noHistory | Chưa có lần xác nhận. | Text empty | * | confirmations.length=0 |
| updateChainage | Cập nhật lý trình | Button primary | * | nav sibling |
| back | (system) | BackButton | * | → `toi` |

**OUT trên slug:** filter · search · export · form edit km · map/GPS · typed CRUD · POST route-confirm · invent GIS/ly-trinh API.

## 3. Action tree (1 action = 1 feature)

```
toi                              ← parent shell · không implement turn PO này
└── toi-ly-trinh                 ← THIS · sheet RO · ME-CHAINAGE
    ├── back → toi               ← chrome · không enqueue
    ├── refresh profile          ← GET auth/profile · in-page · không enqueue
    └── update-chainage          ← PrimaryButton → xac-nhan-tuyen?cap-nhat=1
        └── xac-nhan-tuyen       ← sibling · POST riêng · STATUS draft · không gộp
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `toi-ly-trinh` | Sheet RO + CTA nav | sheet | **this** |
| `toi` | parent back | shell | **không** |
| `xac-nhan-tuyen` | write route-confirm | sheet | **pending_confirm** (dep note · không gộp) |

## 4. Device AC (iOS + Android · dual)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-TLT-01 Open | User đã login · có quyền shell Tôi | Mở Lý trình của tôi | LargeTitle + 2 cards + CTA · loading rồi data/empty |
| AC-TLT-02 Segments | Profile có `segments≥1` | Load OK | Mỗi segment 1 dòng `spanLine` · **không** mock |
| AC-TLT-03 Empty span | `segments=[]` | Load OK | Hiện `#noSpan` copy web · **không** fake row |
| AC-TLT-04 History | `confirmations≥1` | Load OK | Row datetime `vi-VN` + meta span |
| AC-TLT-05 Manager | `isManager && !routeCode` | Render row | Meta = «Xác nhận quản lý, không tuyến» (**GAP-F-TLT-04**) |
| AC-TLT-06 Empty history | `confirmations=[]` | Load OK | `#noHistory` copy |
| AC-TLT-07 Load fail | Network/BFF error | Fail GET | Toast/error · giữ back · **không** demoItems |
| AC-TLT-08 CTA | Tap «Cập nhật lý trình» | Navigate | → `xac-nhan-tuyen?cap-nhat=1` · **0** POST trên slug |
| AC-TLT-09 Refresh | Quay lại sau sibling confirm | Appear/resume | Re-GET profile · UI cập nhật |
| AC-TLT-10 Back | Tap back | Navigate | → parent `toi` |
| AC-TLT-11 Dual | Same AC | iOS 6.9" sim + Android emulator | Cùng copy/bind/kit · **cấm** raw Alert |
| AC-TLT-12 Format | Segment có name+km | Render | Mirror web `spanLine` / `chainageStampText` (**GAP-F-TLT-01**) |

## 5. Non-goals / Cấm

- ERP.* / Domains/Master · invent `GET ly-trinh` · GIS chainage trên slug  
- `mfeStdUrl` · WebView HTML · `yarn start:std` / e2e ở role PO  
- Gộp shell `toi` · sibling `xac-nhan-tuyen` · `toi-*` khác  
- Filter / export toolbar · typed CRUD (Kind A–G)  
- `UIAlert` / `AlertDialog` raw  

## 6. Gaps (handoff Design / SA / Dev)

| ID | Note | Owner next |
|----|------|------------|
| GAP-F-TLT-01 | Format span = web | Design + Dev |
| GAP-F-TLT-02 | CTA nav only · không POST | SA + Dev |
| GAP-F-TLT-03 | Empty copy · không mock | Design + Dev |
| GAP-F-TLT-04 | Manager row copy | Design + Dev |
| GAP-MOB-TLT-NAV-01 | Native route `/toi/ly-trinh` | Design + Dev |
| GAP-MOB-TLT-DATA-01 | GET profile enrich bind | SA + Dev |
| DEP-XNT | Sibling `xac-nhan-tuyen` STATUS draft | PO note · không block DoD RO sheet |

## 7. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android/index.html` |
| zones | `ME-CHAINAGE` · segment · confirmation · chainage.update |
| kit | LargeTitle · section card · body/caption · `LinmPrimaryButton` · Toast |
| reviewUrl | (Design fill) |
| peerStdUrl | — (native) |
| filter/export | none |
| autoApprove | ON |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T14:46:00.000Z |
| versionGate | ok |
| contentHash | sha256:tlt-po-req-20261119a |
| status | done |
| taskId | task_718a426b |
| changeScope | new_page |
| packKind | sheet |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
