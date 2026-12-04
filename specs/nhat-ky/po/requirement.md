# PO — Requirement — nhat-ky (mobile hub)

| | |
|--|--|
| Feature | `nhat-ky` |
| Title | Sổ nhật ký (hub resolver) |
| Role | `po` · `/agent-po-mobile` |
| Lane | `mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native greenfield · web `JournalEntryPage` SSOT) |
| Status | **done** |
| taskId | `task_5ea424d8` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` only) |
| Prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` |
| Demo | **N/A** · **cấm** re-scan / demo-json / fake session (**GAP-PO-DEMO-RESCAN-01**) |
| Peer cite | `web-rmms-cam-journal` (list/form) · **cấm overwrite** |
| ≠ | `cong-viec-nhat-ky` · `rpt-nhat-ky-*` |
| Native | iOS `Linm.RMMS.Mobile.iOS` · Android `Linm.RMMS.Mobile.Android` |
| BFF | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| BE | `Linm.RMMS.WebService` · Patrol · **cấm ERP.*** |
| CTX | `docs/context/features/nhat-ky.md` |
| Zone | web `TD-04` · native `#sc-nhat-ky` |

**Cấm (hub):** invent `NhatKyController` / `api/v1/nhat-ky` · ERP.* · mfeStdUrl · FilterBar / export / typed CRUD · list/form/POST journal trên hub · gộp `nhat-ky-session` / `moi` / `line` · fake active session · overwrite peer.

## 1. Goal / DoD

Người dùng mở `/nhat-ky` → app **GET** `patrol/sessions` thật (Bearer) → nếu có ca tuần đường đang tuần thì **replace** sang `nhat-ky-session` · nếu không thì empty + CTA «Về tuần đường» · lỗi thì banner/toast (**không** fake redirect).

**DoD (PO):** mở hub = live resolve · redirect hoặc empty theo §E real-data · **cấm** mock ca.

## 2. Screens (1 screen · hub)

### S1 — Hub resolve `#sc-nhat-ky` (TD-04)

| Zone / control | VN | controlHint | Kit | AC |
|----------------|----|-------------|-----|----|
| pageTitle | Sổ nhật ký | LargeTitle / TopBar | `LinmLargeTitle` / `LinmTopBar` | Title shell đúng |
| back | (system) | Nav back | system | Rời hub |
| loading | Đang tải… | Loading | indicator | Hiện khi GET in-flight |
| emptyTitle | Chưa có ca | Empty strong | `LinmEmpty` | GET ok · 0 road active |
| emptyBody | Mở ca tuần đường trước khi ghi nhật ký. | Caption | empty | Copy khớp real-data |
| btnBackPatrol | Về tuần đường | PrimaryButton block | `LinmPrimaryButton` | → route `tuan-duong` |
| loadError | Không tải được ca | Error banner/toast | banner | Catch 4xx/5xx/offline · **cấm** fake hit |
| redirectHit | — | Nav replace | — | Hit → `nhat-ky-session` (silent) |
| list / form / export / FilterBar / typed CRUD | — | **OUT** | — | Siblings only |

**Tabs / toolbar / filter / export:** `none` · **cấm invent**.

## 3. Action tree (1 action = 1 feature · hub only)

```
nhat-ky (hub)
├── boot → GET patrol/sessions (status=Đang tuần · audience=self · pageSize=50)
│   ├── pick first patrolType=Tuần đường
│   │   └── HIT → navigate replace → nhat-ky-session(sessionId)   [sibling · enqueue]
│   ├── MISS → empty (emptyTitle/Body + btnBackPatrol)
│   └── ERROR → loadError (+ optional retry) · không redirect
├── btnBackPatrol → tuan-duong                             [sibling CTA · pending_confirm]
└── OUT → journal list/form/POST/PUT/line/moi · FilterBar · export · ERP
```

| Action id | Trigger | Effect | Feature boundary |
|-----------|---------|--------|------------------|
| A-boot | Enter `/nhat-ky` | GET sessions + pick road | **this** |
| A-hit-redirect | Pick hit | replace `nhat-ky-session` | handoff sibling |
| A-empty-cta | Tap btnBackPatrol | open `tuan-duong` | sibling CTA |
| A-error | Catch | show loadError | **this** |
| A-retry | (optional) retry GET | re-boot | **this** |

**Sibling enqueue (không implement trong hub):** `nhat-ky-session` · `nhat-ky-moi` · `nhat-ky-line` · `tuan-duong` (CTA) = pending_confirm.

## 4. Real-data bind (copy §A+§B · hash skip)

| uiField | Label | controlHint | Source |
|---------|-------|-------------|--------|
| pageTitle | Sổ nhật ký | LargeTitle | shell |
| loading | Đang tải… | Loading | local |
| emptyTitle | Chưa có ca | Empty | derived no road |
| emptyBody | Mở ca tuần đường… | Caption | local |
| btnBackPatrol | Về tuần đường | PrimaryButton | nav → `tuan-duong` |
| sessionPick.id | (hidden) | — | GET pick → handoff nav |
| loadError | Không tải được ca | Error | catch |

**Resolve rules:** status=`Đang tuần` · audience=`self` · pageSize=50 · pick first `patrolType=Tuần đường` · hit=replace session · miss=empty · throw=message no redirect · offline=toast + empty · **không** fake.

**API (hub):** `GET mobile-bff/api/v1/patrol/sessions` only · Step 4b **N/A**.

## 5. Device AC (iOS + Android · dual)

| ID | AC | Platform |
|----|----|----------|
| AC-NK-01 | Route `/nhat-ky` mở S1 · title «Sổ nhật ký» | both |
| AC-NK-02 | Boot gọi GET sessions thật (Bearer) · hiện loading | both |
| AC-NK-03 | Có ca road active → replace `nhat-ky-session` (không flash list trên hub) | both |
| AC-NK-04 | Không ca → empty + CTA «Về tuần đường» → `tuan-duong` | both |
| AC-NK-05 | Lỗi mạng/4xx/5xx → loadError · **không** redirect giả | both |
| AC-NK-06 | Offline → toast/empty · **không** fake session | both |
| AC-NK-07 | Hub **không** có FilterBar / export / form journal / typed CRUD | both |
| AC-NK-08 | Không gọi ERP.* · không invent nhat-ky controller | both |
| AC-NK-09 | LargeTitle/TopBar + Empty + PrimaryButton đúng kit Linm | iOS SwiftUI · Android Compose |
| AC-NK-10 | E2E Maestro (qa later): boot hit / empty / error paths | qa queue |

## 6. Non-goals / OUT

- List / form / POST / PUT journal-lines trên hub
- `cong-viec-nhat-ky` · báo cáo `rpt-nhat-ky-*`
- mfeStdUrl / web MAIN3 / ERP.*
- Demo crawl / fake GET 200 session
- Step 4b migration trên role này

## 7. Gaps (track · không block PO)

| ID | Note | Owner next |
|----|------|------------|
| GAP-MOB-NK-HUB-01..06 | Native route + GET + redirect + cấm CRUD + live DTO + sibling split | Design / SA / Dev |
| GAP-PO-DEMO-RESCAN-01 | Hash skip · không re-scan | enforced |

## 8. Handoff — Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | `#sc-nhat-ky` · TD-04 · loading / empty / error · **filter:none · export:none · toolbar:none** |
| reviewUrl | (Design fills) |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| bind | real-data §A+§B · control-hint inventory |
| compact | `handoff/po-compact.md` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:00:00.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-po-requirement-20261120 |
| status | done |
| changeScope | new_page |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok changeScope=new_page -->
