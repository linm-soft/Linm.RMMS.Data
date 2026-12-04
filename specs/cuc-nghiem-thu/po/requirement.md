# PO — Requirement — cuc-nghiem-thu

| | |
|---|---|
| feature | `cuc-nghiem-thu` |
| title | Nghiệm thu, thanh toán (Hub Cục) |
| role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native) · web live AcceptHubPage · **cấm** typed CRUD |
| lane | mobile · iOS + Android |
| demo | **N/A** |
| status | **confirmed** |
| taskId | `task_3dc8614c` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` — **không** chạy e2e ở role này) |
| prior | data_analy **confirmed** · hash skip · contentHash `sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589` |
| at | `2026-11-19T05:05:00.000Z` |

**Cấm:** invent hub/PhPay API · invent `to` pay · ERP.* · mfeStdUrl · gộp list/detail · typed CRUD · re-scan demo · watermark.

## 1. Goal / DoD

**Goal:** Native dual (iOS + Android) ship hub `/cuc/nghiem-thu` parity web `AcceptHubPage` — auth gate + title LOOKUP + 2 hub tiles (1 live → danh-sach · 1 placeholder pay).

**DoD (PASS khi):**
1. Signed-in: mở hub = title «Nghiệm thu, thanh toán» + tileAccept live + tilePay placeholder («Chưa có màn hình.») · **không** GET hub.
2. Guest → login `next=` current path+search.
3. Tap tileAccept → push `cuc-nghiem-thu-danh-sach` (twin list khi base `/hoat-dong`).
4. Tap tilePay → **không** nav · giữ placeholder.
5. Back → `cuc-dbvn` (cuc) / `/hoat-dong` (twin).
6. Offline sau auth: hub static vẫn mở.
7. **OUT** PASS: không invent API / `to` pay / ERP / mfeStdUrl / FAB / export / tile thứ 3.

## 2. changeScope & pack

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| packKind | `hub` |
| formPattern | N/A (no submit) |
| mfe / be | BY-URL `/cuc/nghiem-thu` → AcceptHubPage · URL-MAP **api: —** · BE N/A · BFF none |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| zones | `LAY-NT` · `PH-HUB` · `#sc-cuc-nghiem-thu` |

## 3. Screens (1 surface)

| Screen | Route / id | Zones | Notes |
|--------|------------|-------|-------|
| Hub nghiệm thu | `/cuc/nghiem-thu` · twin `/hoat-dong/nghiem-thu` · `#sc-cuc-nghiem-thu` | LAY-NT · PH-HUB | 1 surface · `tabs: none` · entry ActivityHome `id=accept` / deep-link / `?focus=acceptPay\|pay` |

### Inventory (copy analy · controlHint)

| id | label | controlHint | Required | Source |
|----|-------|-------------|----------|--------|
| pageTitle | Nghiệm thu, thanh toán | Text | * | LOOKUP `acceptTitle` |
| navBack | (chrome) | BackButton | * | `useActivityBase` → cuc-dbvn / hoat-dong |
| tileAccept | Nghiệm thu | HubTile / NavLink | * | LOOKUP `acceptList` · `to` → `cuc-nghiem-thu-danh-sach` |
| tileAcceptSub | Quản lý hồ sơ, biên bản, kết quả nghiệm thu công tác bảo trì | Text | * | LOOKUP `acceptListSub` |
| tilePay | Thanh toán | HubTile placeholder | * | LOOKUP `acceptPay` · **no `to`** · `data-placeholder=1` |
| tilePaySub | Quản lý hồ sơ, khối lượng, giá trị và tình hình thanh toán hợp đồng bảo trì | Text | * | LOOKUP `acceptPaySub` |
| tilePayPending | Chưa có màn hình. | Text | * | LOOKUP `placeholder` |

**Filter / toolbar:** không · **cấm** invent Kind B filter / export.

## 4. Action tree (1 action = 1 feature)

```
cuc-dbvn / ActivityHome.accept / deep-link
└── cuc-nghiem-thu                         ← hub · this feature · auth
    ├── cuc-nghiem-thu-danh-sach           ← tileAccept · **done** (cite · không re-enqueue)
    │   └── cuc-nghiem-thu-danh-sach-detail ← list child · **done**
    ├── tilePay (placeholder)              ← no `to` · **không** enqueue PhPay
    └── hoat-dong-nghiem-thu               ← twin · **pending_confirm** (cấm auto start)
```

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-nghiem-thu` | Accept hub | **this turn** PO |
| `cuc-nghiem-thu-danh-sach` | list | **không** (done) |
| `cuc-nghiem-thu-danh-sach-detail` | detail | **không** (done) |
| `hoat-dong-nghiem-thu` | twin hub | pending_confirm |
| `dang-nhap` | auth gate | reuse · không enqueue form |

## 5. real-data bind (§A+§B)

| uiField | catalogKind | GET | note |
|---------|-------------|-----|------|
| pageTitle … tilePayPending | `ACTIVITY_LOOKUP_STATIC` | **—** | static hub · api none |
| tileAccept nav | NavLink | — | sibling list owns `patrol/nghiem-thu` |
| auth | derived | — | guest → dang-nhap |

map: none · progress: none · **cấm** invent hub GET / PhPay / demoItems SSOT.

## 6. Tech factors (Device)

| Factor | P1 | AC |
|--------|----|----|
| token | required | Guest → login `next=` |
| offline | yes (sau auth) | Hub static mở không mạng |
| GPS / camera / map / biometric / push | no | — |

## 7. Device AC (iOS · Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-HUB-01 | Signed-in · mở `/cuc/nghiem-thu` | Appear | Title + 2 tiles · không GET |
| AC-HUB-02 | Guest | Mở hub | Navigate login `next=/cuc/nghiem-thu…` |
| AC-HUB-03 | Signed-in | Tap tileAccept | Push `cuc-nghiem-thu-danh-sach` |
| AC-HUB-04 | Signed-in | Tap tilePay | Không nav · «Chưa có màn hình.» |
| AC-HUB-05 | Signed-in · `?focus=acceptPay\|pay` | Appear | Scroll/focus tile pay |
| AC-HUB-06 | On hub | Back | Pop → cuc-dbvn / hoat-dong |
| AC-HUB-07 | Signed-in · offline | Mở hub | Vẫn hiện title + 2 tiles |
| AC-HUB-08 | Dual | Same LOOKUP copy | iOS ≡ Android zones LAY-NT / PH-HUB |
| AC-OUT-01 | Any | — | Không invent API / to pay / ERP / mfeStdUrl / FAB / export |

## 8. Tasks (PO → TL)

| id | page | role | deps | notes |
|----|------|------|------|-------|
| T-HUB-UI | cuc-nghiem-thu | design | po | dual prototype · RowList 2 tiles · pending caption |
| T-HUB-SA | cuc-nghiem-thu | sa | po | api none · **cấm** invent PhPay BE / migration hub |
| T-HUB-TL | cuc-nghiem-thu | team_lead | design+sa | task breakdown native |
| T-HUB-DEV-IOS | cuc-nghiem-thu | dev | tl | iOS hub screen |
| T-HUB-DEV-AND | cuc-nghiem-thu | dev | tl | Android hub screen |
| T-HUB-QA | cuc-nghiem-thu | qa | dev | e2e-qa-mobile · AC-HUB-* |

## 9. Open questions

**none** — pay placeholder intentional · twin `hoat-dong-nghiem-thu` pending_confirm · children list/detail done.

## 10. Handoff Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| inputs | control-hint · real-data §B · this requirement · zones LAY-NT / PH-HUB |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android/index.html` |
| constraints | hub static · 1 live + 1 placeholder · dual parity · **cấm** invent pay nav / filter / export |
| reviewUrl | (Design next) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T05:05:00.000Z` |
| analyContentHash | sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589 |
| versionGate | ok |
| taskId | `task_3dc8614c` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
