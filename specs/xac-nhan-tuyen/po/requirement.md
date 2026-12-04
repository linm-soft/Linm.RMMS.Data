# PO — Requirement — xac-nhan-tuyen

| | |
|--|--|
| Feature | `xac-nhan-tuyen` |
| Title | Xác nhận tuyến |
| Alias | `xac-nhan-tuyen` |
| Lane | `mobile` · packKind=`sheet` |
| changeScope | `new_page` (sheet write confirm · **cấm** typed CRUD / Kind A–G / erp-form-context) |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Task | `task_3ba38842` |
| Prior | data_analy `confirmed` · hash skip · **cấm** re-scan demo |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| demo | **N/A** · zone `ROUTE-CONFIRM` |
| peerStdUrl / mfeStdUrl | — · **cấm** |
| Sibling | `toi-ly-trinh` RO · DEP-XNT closes when this ships |
| Out of scope | invent `xac-nhan-tuyen` API · ERP.* · filter/export · shell hub · gộp ly-trinh |

## 1. Goal / DoD

Người dùng xác nhận (hoặc cập nhật) tuyến + lý trình trên sheet native trước khi vào app / từ CTA `toi-ly-trinh`.

| DoD | Pass when |
|-----|-----------|
| Confirm = POST thật | `POST integration/users/me/route-confirm` · **cấm** fake 200 |
| Hydrate | Appear → `GET auth/profile` → segments + `isDeclaredManager` + `routeRequired` |
| Manager optional | `isManager` + empty segments → POST OK (BE allow) |
| Dual native | iOS + Android cùng inventory · hide tab bar |
| Nav modes | !updating → `/trang-chu` · updating (`cap-nhat=1`) → `/toi/ly-trinh` |
| DEP-XNT | Sibling toast-only CTA closes khi sheet này ship |

## 2. Screens / zones (1 surface)

| Screen id | Zone | Route | Chrome | Notes |
|-----------|------|-------|--------|-------|
| `ROUTE-CONFIRM` | `data-feature=web-rmms-route-confirm` · `data-testid=rmms-route-confirm-page` | `/xac-nhan-tuyen` | LargeTitle + scroll · **hide tab bar** | Title «Xác nhận» / «Cập nhật» theo query |

- tabs: none · filter: none · export: none  
- reviewUrl: (Design next) · peerStdUrl: —

## 3. Action tree (1 action = 1 feature)

```
shell / trang-chu  ← parent · needsRouteConfirm · không implement turn này
└── xac-nhan-tuyen ← THIS · sheet confirm write
    ├── back → trang-chu (!updating)
    ├── back → toi-ly-trinh (updating)
    ├── hydrate / search / add-remove / locate  ← in-page · không enqueue
    └── confirm → POST → success nav
        └── toi-ly-trinh  ← sibling RO · enqueue riêng (đã có)
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `xac-nhan-tuyen` | Sheet confirm write | sheet | **this** |
| shell / trang-chu | Gate / success nav | shell | không |
| `toi-ly-trinh` | RO + CTA | sheet | không gộp |

## 4. Inventory (controlHint · copy analy)

| id | Label VN | controlHint | Required | Bind |
|----|----------|-------------|----------|------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | * | query `cap-nhat` |
| lead | Xác nhận tuyến và lý trình trước khi vào màn hình. | Text | * | static |
| isManager | Tôi là quản lý | Checkbox | | GET `isDeclaredManager` → POST `isManager` |
| routeHint | needOne / managerHint | Text hint | * | GET `routeRequired` |
| route.routeCode | Tuyến đường | Search | * if !manager filled | GET `road-routes/search` → `segments[].routeCode` |
| route.kmFrom | Từ km | Number | * if started | `segments[].kmFrom` |
| route.kmTo | Đến km | Number | * if started · ≥ from | `segments[].kmTo` |
| route.locate | Lấy vị trí | Button | | GPS optional · shared kit |
| addRoute / removeRoute | Thêm / Xóa tuyến | Button secondary | | local rows · manager → 0 OK |
| save | Xác nhận | Button primary | * | POST · saving «Đang lưu…» |
| formError | validation / API | Text error | | GAP-F-XNT-01 |
| back | (system) | BackButton | | updating→ly-trinh · else→trang-chu |

**Errors:** `err.needOne` · `err.needRoute` · `err.kmOrder` · `err.save` (message BE nếu có).

## 5. API (sameMobile · DOMAIN Integration · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `auth/profile` | hydrate segments + manager + routeRequired |
| POST | `integration/users/me/route-confirm` | body: `isManager` + `segments[]` |
| GET | `integration/road-routes/search` | route picker |

Prefix: `mobile-bff/api/v1`. **Cấm** ERP.* · invent controller · App→RMMS host trực tiếp.

## 6. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-XNT-01 | User `needsRouteConfirm` | Open sheet | Title «Xác nhận» · tab bar hidden · GET profile hydrate |
| AC-XNT-02 | `routeRequired=true` · empty rows | Tap Xác nhận | `err.needOne` · no POST |
| AC-XNT-03 | Partial row (thiếu code/km) | Tap Xác nhận | `err.needRoute` |
| AC-XNT-04 | kmTo < kmFrom | Tap Xác nhận | `err.kmOrder` |
| AC-XNT-05 | Manager checked · 0 segments | Tap Xác nhận | POST OK · nav success |
| AC-XNT-06 | Valid segments · !updating | POST 200 | replace → `/trang-chu` · publish profile |
| AC-XNT-07 | Valid · `?cap-nhat=1` | POST 200 | replace → `/toi/ly-trinh` |
| AC-XNT-08 | POST fail / offline | Submit | formError · **cấm** fake success |
| AC-XNT-09 | Updating mode | Back | → `toi-ly-trinh` |
| AC-XNT-10 | !updating | Back | → `trang-chu` |
| AC-XNT-11 | Form | Thêm / Xóa tuyến | rows mutate · clear error |
| AC-XNT-12 | Chainage row | Search + locate | search API · GPS optional · không map screen |

## 7. Tech factors

| Factor | Value |
|--------|-------|
| GPS | optional on chainage row |
| camera / map / biometric / push | no |
| offline | fail → inline/toast · không fake 200 |
| token | Keychain / Encrypted · Bearer |
| tabBar | **hidden** on this route |
| alert | **cấm** raw alert · kit toast/inline |

## 8. Gaps → Design / SA / Dev

| Gap | Owner |
|-----|-------|
| GAP-MOB-XNT-NAV-01 dual sheet hide tab · nav modes | Design + Dev |
| GAP-MOB-XNT-SCR-01 dual Design pack + reviewUrl | Design |
| GAP-MOB-XNT-API-01 same BFF paths | SA + Dev |
| GAP-MOB-XNT-KIT-01 reuse RouteChainage kit | Design + Dev |
| GAP-F-XNT-01 validation messages | Design + Dev |
| DEP-XNT close | Dev when sheet ships |

## 9. Handoff Design

- Dual iOS + Android prototype · zone `ROUTE-CONFIRM` · inventory §4  
- Multi-row RouteChainage + manager checkbox + primary confirm  
- Hide tab bar · no filter/export · no typed CRUD  
- Kit: LargeTitle · Checkbox · shared chainage · LinmPrimaryButton · inline error  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T16:20:32.000Z |
| versionGate | ok |
| contentHash | sha256:xnt-po-req-20261119a |
| status | confirmed |
| taskId | task_3ba38842 |
| priorAnalyHash | sha256:xnt-hint-20261119a · sha256:xnt-real-20261119a |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
