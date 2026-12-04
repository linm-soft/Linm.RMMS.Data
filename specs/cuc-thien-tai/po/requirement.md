# PO — Requirement — cuc-thien-tai

| | |
|---|---|
| feature | `cuc-thien-tai` |
| title | Phòng chống thiên tai (Hub Cục) |
| role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native) · web live StormHubPage · **cấm** typed CRUD |
| lane | mobile · iOS + Android |
| demo | **N/A** |
| status | **confirmed** |
| taskId | `task_1b63f217` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` — **không** chạy e2e ở role này) |
| prior | data_analy **confirmed** · hash skip · contentHash `sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba` |
| at | `2026-11-19T05:39:14.000Z` |

**Cấm:** invent `api/v1/cuc/thien-tai/*` · invent NavLink `to` trên 4 rows · invent listDeferred (van-ban/du-bao/ung-pho/ket-qua) · Forecast* · ERP.* · mfeStdUrl · typed CRUD · toolbar/export · gộp twin/rpt-thien-tai · re-scan demo · watermark · start twin `pending_confirm`.

## 1. Goal / DoD

**Goal:** Native dual (iOS + Android) ship hub `/cuc/thien-tai` parity web `StormHubPage` — auth gate + title LOOKUP + hero storm + **4 PlaceholderRow** (không nav) + focus scroll.

**DoD (PASS khi):**
1. Signed-in: mở hub = title «Phòng chống thiên tai» + hero + 4 rows + pending «Chưa có màn hình.» · **không** GET.
2. Guest → login `next=/cuc/thien-tai` (reuse `dang-nhap` · **không** enqueue).
3. Tap bất kỳ row* → **không** navigate · giữ placeholder (parity web).
4. `?focus=stormDoc|stormForecast|stormWork|stormResult` (+ short) → scroll/highlight row nearest.
5. Back → `cuc-dbvn`.
6. Offline sau auth: hub static vẫn mở.
7. Dual: cùng zones `#sc-cuc-thien-tai` / `LAY-STORM` / `PH-HUB` · LOOKUP copy VN · icons web (`cloud`/`doc`/`sun`/`gear`/`bars`).
8. **OUT** PASS: không invent API / list route / ERP / mfeStdUrl / FAB / export / submit.

## 2. changeScope & pack

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| packKind | `hub` |
| formPattern | N/A (no submit) |
| mfe / be | BY-URL `/cuc/thien-tai` → StormHubPage · URL-MAP **api: —** · BE N/A · BFF none |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| zones | `LAY-STORM` · `PH-HUB` · `#sc-cuc-thien-tai` |
| thisAction | **Hub `/cuc/thien-tai` only** · **cấm** gộp twin / listDeferred body |

## 3. Screens (1 surface)

| Screen | Route / id | Zones | Notes |
|--------|------------|-------|-------|
| Hub PCTT | `/cuc/thien-tai` · twin `/hoat-dong/thien-tai` · `#sc-cuc-thien-tai` | LAY-STORM · PH-HUB | 1 surface · `tabs: none` · entry `cuc-dbvn` rowStorm / deep-link / `?focus=` |

### Inventory (copy analy · controlHint)

| id | label | controlHint | Required | Source |
|----|-------|-------------|----------|--------|
| pageTitle | Phòng chống thiên tai | Text / NavTitle | * | LOOKUP `stormTitle` · icon `cloud` |
| navBack | Quay lại | BackButton | * | → `cuc-dbvn` |
| heroPhoto | (storm hero) | Image | * | asset `bg-storm-hq.jpg` · decorative · ≠ map |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | * | LOOKUP `stormDoc` · sub `stormDocSub` · icon `doc` · **no `to`** |
| rowForecast | Dự báo | PlaceholderRow | * | LOOKUP `stormForecast` · icon `sun` · **no `to`** |
| rowWork | Hoạt động | PlaceholderRow | * | LOOKUP `stormWork` · icon `gear` · **no `to`** |
| rowResult | Kết quả | PlaceholderRow | * | LOOKUP `stormResult` · icon `bars` · **no `to`** |
| pendingCopy | Chưa có màn hình. | Text | * | LOOKUP `placeholder` · dưới mỗi row không `to` |
| rowChevron | › | Chrome | | visual only |
| focusScroll | (focus) | chrome | | `?focus=` scrollIntoView |

**Filter / toolbar:** không · **cấm** invent Kind B filter / export.

## 4. Action tree (1 action = 1 feature)

```
cuc-dbvn (rowStorm) / deep-link
└── cuc-thien-tai                      ← hub · this feature · auth
    ├── [rowDoc]                       ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowForecast]                  ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowWork]                      ← placeholder · same-slug · KHÔNG enqueue
    ├── [rowResult]                    ← placeholder · same-slug · KHÔNG enqueue
    └── hoat-dong-thien-tai            ← twin hub · pending_confirm · cấm auto start
```

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-thien-tai` | Storm hub | **this turn** PO |
| `hoat-dong-thien-tai` | twin hub | **pending_confirm** (cấm auto start · GAP-MOB-ACT-06) |
| 4 placeholder rows | same-slug | **không** enqueue (chưa BY-URL list) |
| `dang-nhap` | auth gate | reuse · không enqueue form |
| listDeferred / rpt-thien-tai | — | **OUT** · cấm invent |

## 5. real-data bind (§A+§B)

| uiField | catalogKind | GET | note |
|---------|-------------|-----|------|
| pageTitle … pendingCopy | `ACTIVITY_LOOKUP_STATIC` | **—** | static hub · api none |
| heroPhoto | asset | — | `bg-storm-hq.jpg` |
| auth | derived | — | guest → dang-nhap `next=/cuc/thien-tai` |
| focus | derived | — | `?focus=` → scroll |

map: none · progress: none · **cấm** invent hub GET / demoItems / Forecast* / mount listDeferred.

## 6. Tech factors (Device)

| Factor | P1 | AC |
|--------|----|----|
| token | required | Guest → login `next=/cuc/thien-tai` |
| offline | yes (sau auth) | Hub static mở không mạng |
| GPS / camera / map / biometric / push | no | hero ≠ map |

## 7. Device AC (iOS · Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-HUB-01 | Signed-in · mở `/cuc/thien-tai` | Appear | Title + hero + 4 rows + pending · không GET |
| AC-HUB-02 | Guest | Mở hub | Navigate login `next=/cuc/thien-tai` |
| AC-HUB-03 | Signed-in | Tap rowDoc/Forecast/Work/Result | Không nav · giữ «Chưa có màn hình.» |
| AC-HUB-04 | Signed-in · `?focus=stormDoc` (etc.) | Appear | Scroll/highlight row nearest |
| AC-HUB-05 | On hub | Back | Pop → `cuc-dbvn` |
| AC-HUB-06 | Signed-in · offline | Mở hub | Vẫn hiện hero + 4 rows |
| AC-HUB-07 | Dual | Same LOOKUP copy | iOS ≡ Android zones LAY-STORM / PH-HUB |
| AC-OUT-01 | Any | — | Không invent API / list `to` / ERP / mfeStdUrl / FAB / export / submit |

## 8. Tasks (PO → TL)

| id | page | role | deps | notes |
|----|------|------|------|-------|
| T-HUB-UI | cuc-thien-tai | design | po | dual prototype · hero + 4 PlaceholderRow · pending caption |
| T-HUB-SA | cuc-thien-tai | sa | po | api none · **cấm** invent BFF/BE/migration hub |
| T-HUB-TL | cuc-thien-tai | team_lead | design+sa | task breakdown native |
| T-HUB-DEV-IOS | cuc-thien-tai | dev | tl | iOS hub screen |
| T-HUB-DEV-AND | cuc-thien-tai | dev | tl | Android hub screen |
| T-HUB-QA | cuc-thien-tai | qa | dev | e2e-qa-mobile · AC-HUB-* |

## 9. Open questions

**none** — 4 rows placeholder intentional · twin `hoat-dong-thien-tai` pending_confirm · listDeferred do-not-mount · hash skip analy.

## 10. Handoff Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| inputs | control-hint · real-data §B · this requirement · zones LAY-STORM / PH-HUB |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android/index.html` |
| constraints | hub static · 4 placeholder · dual parity · **cấm** invent row `to` / filter / export / listDeferred UI |
| reviewUrl | (Design next) |
| autoApprove | ON — Design tự confirm khi tới lượt · **cấm** chain role khác trong task này (**GAP-PKT-ROLE-01**) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T05:39:14.000Z` |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| versionGate | ok |
| status | confirmed |
| taskId | `task_1b63f217` |
| sources | data_analy-compact · cuc-thien-tai-control-hint · cuc-thien-tai-real-data · cuc-thien-tai-action-tree · StormHubPage.tsx |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
