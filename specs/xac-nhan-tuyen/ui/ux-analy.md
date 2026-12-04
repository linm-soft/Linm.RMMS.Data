# UX analy — xac-nhan-tuyen

**Sources:** prototype/ios · prototype/android · ui/design.md · `_data-analy/xac-nhan-tuyen-control-hint.md` (hash skip)  
**Brand tokens:** primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · warn `#FCB43C` · danger `#F03C30` · surface `#F2F2F7`  
**Command:** `/mobile-ui-ux-analy`

## 1. IA

```
shell needsRouteConfirm → /xac-nhan-tuyen (Xác nhận)
toi-ly-trinh → /xac-nhan-tuyen?cap-nhat=1 (Cập nhật)
  GET auth/profile → hydrate
  POST route-confirm → !updating?/trang-chu : /toi/ly-trinh
  back → same mode targets
```

In-page tabs: **none**. Filter: **none**. Export: **none**. TabBar: **hidden** trên slug.

## 2. Màn

| DES / id | Tên VN | iOS chrome | Android chrome | CTA |
|----------|--------|------------|----------------|-----|
| DES-MOB-ROUTE-CONFIRM `ROUTE-CONFIRM` | Xác nhận tuyến | LargeTitle + back | TopAppBar + back | primary save |
| `#isManager` | Tôi là quản lý | checkbox row | checkbox/switch | — |
| `#routeRows` | Tuyến {n} | chainage group | chainage group | search · locate · remove |
| `#addRoute` | Thêm tuyến | text button | text/outline | append |
| `#save` | Xác nhận | primary | primary | POST |
| `#formError` | Error | inline | inline/toast | — |

## 3. Zone

### DES-MOB-ROUTE-CONFIRM `ROUTE-CONFIRM`

| Zone | User thấy | Map | SwiftUI | Compose |
|------|-----------|-----|---------|---------|
| Nav | Title + back · no tab | LargeTitle / top bar | `LinmLargeTitle` | `LinmTopBar` |
| Lead | caption | `.lead` | Text secondary | same |
| Manager | checkbox | `.check` | `LinmCheckbox` | Toggle row |
| Hint | needOne / manager | `.hint` | caption | same |
| Route row | search + km + locate | `RouteChainageField` | shared kit | shared kit |
| Add | Thêm tuyến | `.add` | text button | outline |
| Error | validation / API | `.error` | error text | same / toast |
| Save | Xác nhận | `.save` | `LinmPrimaryButton` | same |

**States:** loading · ready · manager-empty · validating · saving · success · error · leave dirty  
**OUT:** typed CRUD · filter · export · invent API · ERP.* · GIS map screen · gộp sibling/shell · raw alert · fake success.

## 4. Copy SSOT

Xác nhận · Cập nhật · Xác nhận tuyến và lý trình trước khi vào màn hình. · Tôi là quản lý · Phải có ít nhất 1 tuyến và lý trình. · Tuyến và lý trình không bắt buộc. · Tuyến {n} · Tuyến đường · Từ km · Đến km · Lấy vị trí · Xóa tuyến · Thêm tuyến · Xác nhận · Đang lưu… · Đang tải… · Chọn tuyến và nhập lý trình từ km, đến km. · Km đến phải lớn hơn hoặc bằng km từ. · Không lưu được xác nhận

**Cấm trên máy:** «bản Gói N» · device label trên title · watermark · raw `alert` · fake success khi POST fail.

## 5. Brand

Primary `#0C84C0` · deep `#086A9A` · danger `#F03C30` · surface `#F2F2F7` · card `#FFFFFF` · radius 12–16 · type ≥13/16 · **cấm** M3 tím.

## 6. Signal

N/A trên slug (gate ở shell `needsRouteConfirm`).

## 7. Pictogram

Back system chevron dual. Search / locate dùng shared chainage glyphs — **cấm** Material `Build` / random Icons.Filled.

## 8. Motion

Không `/wf-anim`. CTA tap feedback · saving disable · toast/error fade · optional leave dialog.

## 9. GAP

| ID | Demo vs native | Quyết định |
|----|----------------|------------|
| GAP-DES-DEMO-RESCAN-01 | hash skip | **PASS** · control-hint + real-data + PO · không crawl |
| GAP-MOB-XNT-SCR-01 | dual pack | **PASS** · ios+android `ROUTE-CONFIRM` |
| GAP-MOB-XNT-KIT-01 | chainage kit | **implement_kit** dual |
| GAP-MOB-XNT-NAV-01 | hide tab · mode nav | **PASS** design · Dev wire |
| GAP-F-XNT-01 | formError | **PASS** · needOne/needRoute/kmOrder/save |
| GAP-MOB-UX-07 | design ↔ HTML dual | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix | **PASS** `ios/` · `android/` |
| GAP-MOB-ACT-07 | no typed CRUD | **PASS** · sheet confirm write only |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:30:00.000Z |
| versionGate | ok |
| status | done |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
