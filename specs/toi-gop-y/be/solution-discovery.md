# SA — Solution discovery — toi-gop-y (mobile list)

| | |
|--|--|
| Feature | `toi-gop-y` |
| Title | [Mobile] Góp ý hệ thống — list inbox |
| Role | `sa` · `/agent-sa-mobile` |
| packKind | `list` |
| changeScope | `new_page` |
| lane | `mobile` · **cấm** mfeStdUrl · **cấm** ERP.* |
| Status | **confirmed** (autoApprove ON) |
| taskId | `task_15d2b39c` |
| prior | data_analy · po · design = **confirmed** |
| contentHashPrior | `sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461` |

## 1. Goal

Native **FEEDBACK-LIST** (iOS + Android): inbox góp ý · filter status chips · CTA → `toi-gop-y-moi` · row → `toi-gop-y-detail`.  
**Không** typed CRUD / search UI / export / body-media trên slug này.

## 2. Architecture (same BFF)

| Layer | Repo | Responsibility |
|-------|------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | FEEDBACK-LIST · chips · nav · EmptyChrome |
| Client | `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` | auth header · GET list only |
| BFF | `Linm.RMMS.Mobile.Bff` | catch-all proxy · **không** FeedbackController riêng |
| Domain | `Linm.RMMS.WebService` · Integration · `AppFeedbacksController` | `api/v1/integration/feedbacks` |
| Entity | `rmms_app_feedbacks` | live schema · Step 4b **không** ở SA |

**Cấm:** invent `api/v1/feedback` · `api/v1/nhan-dan/gop-ys` · ERP.* · DbContext trên BFF · bind web `mfeStdUrl`.

## 3. API contract (this slug only)

| Action | Method | Path (after `{BffPrefix}`) | Notes |
|--------|--------|----------------------------|-------|
| Load / filter | GET | `integration/feedbacks?page=1&pageSize=50[&status=]` | omit `status` khi «Tất cả» |
| CTA mới | — | — | local nav → `toi-gop-y-moi` |
| Row | — | — | local nav → `toi-gop-y-detail` + `id` |
| Back | — | — | local nav → `toi` `#meFeedback` |

**OUT this slug:** POST create · GET by id · POST status · files · PUT/DELETE · query `search` UI (**GAP-F-TGY-02** — BE có, UI **cấm** invent).

### Query

| Param | Native | Notes |
|-------|--------|-------|
| `page` | `1` | hardcode parity web |
| `pageSize` | `50` | BE allow 50/100/200/500 |
| `status` | chip | `pending`·`confirmed`·`doing`·`done`·`rejected` |
| `search` | **OUT UI** | cấm search box |

### DTO bind (list row · `AppFeedbackDto`)

| Field | UI | Notes |
|-------|-----|-------|
| `Id` | key + nav | Guid |
| `ScreenName` \|\| `Code` \|\| `—` | title | prefer ScreenName |
| `Status` / label | Badge | pending…rejected (+ legacy draft/sent nếu có) |
| `SenderName` | meta | hide if empty |
| `TicketName` / `TicketId` / `TicketDueOn` / `ConfirmNote` | meta | hide if empty |
| `SubmittedAt` | datetime | ICT · `—` if null |
| `Body` / `MediaIds` / `Timeline` / `Reply*` | **OUT** list | sibling detail |

## 4. Screens / zones → native

| Zone id | Native kit (design) | Behavior |
|---------|---------------------|----------|
| S-TGY-01 · FEEDBACK-LIST | LargeTitle · LinmPrimaryButton · chip filter · LinmCard/LinmListRow · LinmBadge · EmptyChrome | dual kit iOS+Android |
| pageTitle | LargeTitle | «Góp ý hệ thống» |
| btnNew | LinmPrimaryButton | → moi |
| statusFilter | Chip filter | GET + status |
| listEmpty / listError | EmptyChrome | no mock · keep back on error |
| row.* | card/row | title/badge/meta/datetime |

Prototype (path only):  
`specs/toi-gop-y/ui/prototype/ios/index.html` · `…/android/index.html` · real_view_parity=v1.

## 5. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Offline | **require network** cho load/filter — empty/error chrome khi fail; **không** invent local CRUD cache write |
| Cache | optional read-through OK nếu team pattern sẵn · **không** stale-as-source-of-truth cho filter |
| GPS | **N/A** — list inbox không cần location |
| Auth | same BFF bearer · 401 → app auth flow (AC-TGY-14) · **cấm** raw Alert invent |
| Peer | `feedback` P1 sheet — **không** overwrite |

## 6. Gaps / deps (handoff TL)

| Id | Type | Note |
|----|------|------|
| GAP-F-TGY-02 | hard | BE `search` · UI **cấm** invent |
| DEP-MOI | sibling | CTA → `toi-gop-y-moi` (STATUS draft sibling OK) |
| DEP-DETAIL | sibling | row → `toi-gop-y-detail` + id |
| MOB-TGY-NAV/DATA/PEER | tracked PO | back · bind · peer no-overwrite |
| Step 4b | skip | schema live · **không** migration ở SA |

## 7. Dev / QA handoff (ids)

- next: `/agent-team-lead` → task breakdown  
- implement: `/agent-dev-ios` + `/agent-dev-android` (role sau)  
- QA: e2eQa ON · queued `/agent-qa*` · **cấm** e2e ở SA  
- AC: AC-TGY-01..14 (PO)  
- **Cấm** Write MFE/native trong role SA

## 8. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| reason | Design confirmed · BFF Signed · control/DTO từ data_analy · không invent API |
| confirmedAt | `2026-11-19T15:35:00.000Z` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T15:35:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:65b2344970ef0e0e8c86d7622807c51740ff0a07675f02348468001c4e31d461 |
| taskId | `task_15d2b39c` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
