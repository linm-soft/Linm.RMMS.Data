# PO Requirement — cuc-ke-hoach (mobile · Hub kế hoạch bảo trì)

| | |
|---|---|
| feature | `cuc-ke-hoach` |
| packKind | **hub** |
| changeScope | `new_page` (native dual · web page live) |
| role | `po` · `/agent-po-mobile` |
| lane | mobile |
| route | `/cuc/ke-hoach` · twin `/hoat-dong/ke-hoach` (pending_confirm · **cấm** auto start) |
| screenId | `#sc-cuc-ke-hoach` · zones `LAY-PLAN` / `PH-HUB` |
| demo | **N/A** (STATUS) · SSOT web `PlanHubPage.tsx` |
| prior | data_analy **confirmed** · contentHash `sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0` |
| taskId | `task_ed8b79fb` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| at | `2026-11-18T23:10:00.000Z` |

**Cấm:** invent `api/v1/cuc/ke-hoach/*` · typed CRUD · ERP.* · mfeStdUrl · invent 12 kid BY-URL · bind work-orders trên hub · toolbar/export · re-scan demo (GAP-PO-DEMO-RESCAN-01).

## 1. Goal / DoD

Người dùng staff đã auth mở hub **Kế hoạch bảo trì** trên iOS + Android: title LOOKUP + 1 hub-row **Thông tin chung** (nav sibling) + 4 accordion khu QLĐB × 3 placeholder kids (pending copy · no-op) · focus query mở đúng zone · back → `cuc-dbvn`. **Không** GET BFF trên owner.

## 2. changeScope notes

`changeScope=new_page` · packKind=hub · BY-URL `/cuc/ke-hoach` · **api: —** · formPattern=N/A · BFF none · Step 4b N/A.

## 3. Screens (1 action = 1 feature)

| Screen | id | Platform | Entry | Exit |
|--------|-----|----------|-------|------|
| Plan hub | `#sc-cuc-ke-hoach` | iOS + Android dual | parent `cuc-dbvn` rowPlan · deep-link `/cuc/ke-hoach` · guest→login `next=` | Back → `cuc-dbvn` · planInfo → `cuc-ke-hoach-thong-tin` |

**Tabs:** none (shell chrome only). **Toolbar/export:** none.

### Screen map — controls (khớp control-hint + real-data §B)

| id | Label VN | controlHint | Source | Behavior |
|----|----------|-------------|--------|----------|
| pageTitle | Kế hoạch bảo trì | Text / NavTitle | LOOKUP `planTitle` · icon `cal` | luôn hiện khi signed-in |
| navBack | Quay lại | BackButton | TopBar | pop → `cuc-dbvn` |
| rowPlanInfo | Thông tin chung | HubRow / NavLink | LOOKUP `planInfo` · icon `info` blue · chevron | push `cuc-ke-hoach-thong-tin` (twin-aware path) |
| zone1..4 | Khu Quản lý đường bộ 1..4 | AccordionHeader | LOOKUP `planZone1..4` · icon `road` | local toggle · default open zone1 (no focus) |
| kidRoutine ×4 | Bảo dưỡng thường xuyên | PlaceholderRow | LOOKUP `planRoutine` | **no-op** · pending |
| kidPeriodic ×4 | Sửa chữa định kỳ | PlaceholderRow | LOOKUP `planPeriodic` | **no-op** · pending |
| kidEmergency ×4 | Sửa chữa đột xuất | PlaceholderRow | LOOKUP `planEmergency` | **no-op** · pending |
| pendingCopy | Chưa có màn hình. | Text caption | LOOKUP/FB `placeholder` | dưới mỗi kid |
| focus | `?focus=…` | derived | URLSearchParams | open zone + scroll kid · ignore unknown |

## 4. Action tree (owner only · cite sibling)

```
cuc-dbvn
└── cuc-ke-hoach                    ← THIS feature · hub · auth · api none
    ├── cuc-ke-hoach-thong-tin      ← cite only (done) · planInfo nav
    │   └── …-detail                ← cite only
    ├── [zone×kid placeholders]     ← same-slug chrome · KHÔNG enqueue
    └── hoat-dong-ke-hoach          ← twin · pending_confirm · cấm auto start
```

| feature | kind | enqueue |
|---------|------|---------|
| `cuc-ke-hoach` | hub | **this turn** |
| `cuc-ke-hoach-thong-tin*` | list/sheet | **không** re-start |
| 12 kid placeholders | — | **không** (chưa BY-URL) |
| `hoat-dong-ke-hoach` | twin hub | pending_confirm only |
| `dang-nhap` | auth chrome | reuse · không enqueue form |

## 5. Device Acceptance Criteria (AC)

| ID | AC | Pass |
|----|-----|------|
| AC-AUTH-01 | Guest mở `/cuc/ke-hoach` → login `next=/cuc/ke-hoach` | dual |
| AC-HUB-01 | Signed-in: title + planInfo row + 4 zones + 3 kids/zone + pending copy · **không** network GET hub | dual |
| AC-NAV-01 | Tap planInfo → `cuc-ke-hoach-thong-tin` · Back hub → `cuc-dbvn` | dual |
| AC-ACC-01 | Tap zone header toggle expand/collapse · chevron ▾/› · default zone1 open | dual |
| AC-PLACE-01 | Tap kid placeholder = no-op · giữ «Chưa có màn hình.» · **không** route | dual |
| AC-FOCUS-01 | `?focus=planPeriodic` / `planEmergency` / `planZone{2..4}{Routine\|Periodic\|Sudden}` mở đúng zone + scroll | dual |
| AC-OFF-01 | Offline sau auth: hub vẫn render (static LOOKUP) | dual |
| AC-OUT-01 | Không toolbar/export · không invent kid screen · không bind work-orders trên hub · không ERP.* / mfeStdUrl | dual |

## 6. Data / API (PO contract)

| Item | Contract |
|------|----------|
| BFF owner | **none** · URL-MAP api `—` |
| Labels | `ACTIVITY_LOOKUP_STATIC` / native equivalent · cùng copy VN web |
| Auth | token required · reuse parent staff chrome |
| Sibling | planInfo → list GET work-orders **chỉ** trên `cuc-ke-hoach-thong-tin` |
| Empty/fail | no GET → n/a empty list trên hub · kid = pending UI |

## 7. Tech factors

| Factor | Value |
|--------|-------|
| GPS / camera / map / biometric / push | no |
| offline | **yes** (sau auth · static) |
| token | required |

## 8. OUT / Gaps (handoff Design)

| OUT | Gap / note |
|-----|------------|
| invent API / CRUD / kid BY-URL | PLACEHOLDER kids · chờ BY-URL riêng |
| gộp list/detail / work-orders | sibling owner |
| twin ship | `hoat-dong-ke-hoach` pending_confirm |
| Excel / toolbar Kind B | hub none |

**Next role:** Design (`ui/design.md` · dual prototype) — **cấm** start Dev/QA trong task PO này.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-18T23:10:00.000Z` |
| versionGate | ok |
| priorHash | sha256:a62b41cdae3d7c811291017721778c2717abcb2a69eb05e804addd789fd89ca0 |
| status | done |
| taskId | `task_ed8b79fb` |
| sources | data_analy-compact · control-hint · real-data · action-tree |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
