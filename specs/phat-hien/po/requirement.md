# PO — Requirement — phat-hien (mobile hub)

| | |
|--|--|
| Feature | `phat-hien` |
| Title | Phiếu phát hiện (hub) |
| Role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native greenfield · web `FindingEntryPage` SSOT · BY-URL hub) |
| lane | mobile · iOS + Android · BFF `Linm.RMMS.Mobile.Bff` · BE `Linm.RMMS.WebService` |
| route | `/phat-hien` · replace → `/phat-hien/:sessionId` (+ optional `?status=`) |
| demo | **N/A** · zone web `TK-02` |
| peer | `tuan-kiem` · `web-rmms-cam-finding` — **cite only · cấm overwrite** |
| children | `phat-hien-session` · `phat-hien-moi` · `phat-hien-review` · `phat-hien-sua` · `phat-hien-detail` |
| ctx | `docs/context/features/phat-hien.md` (PO tạo · đóng GAP-MOB-PH-CTX-01) |
| taskId | `task_3eeece0b` |
| prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` · hash skip |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| status | **done** |
| at | `2026-11-20T01:50:00.000Z` |

**Cấm:** invent `api/v1/phat-hien` · ERP.* · mfeStdUrl · typed CRUD / FilterBar / export trên hub · gộp FIND-L/F/D/review · hardcode/fake sessionId · mock GPS · re-scan demo (GAP-PO-DEMO-RESCAN-01).

---

## 1. Goal

Native dual (iOS + Android) ship **hub Phiếu phát hiện** parity web `FindingEntryPage` / zone `TK-02`: resolve GET active Tuần kiểm session → navigate replace list; empty → CTA về tuần kiểm; guest → login. **Không** mutate session / findings trên hub.

## 2. DoD (PO)

1. Hub mở với **data thật** GET `patrol/sessions?status=Đang tuần&audience=self` · client pick first `patrolType=Tuần kiểm` — **cấm** in-app mock session (`GAP-MOB-REAL-02`).
2. Có inspect active → **replace** `/phat-hien/:sessionId` · forward deep-link `?status=` nếu có · **không** in-page list.
3. 0 inspect → empty «Chưa có đợt» + hint + CTA «Về tuần kiểm» → `/tuan-kiem` · hub vẫn mở.
4. Load fail → error inline/toast · **cấm** alert · **cấm** fake session. Guest → empty + CTA Đăng nhập.
5. 1 action = 1 feature (action-tree) · children enqueue riêng — **không** gộp FIND-* · **không** POST/PUT findings trên hub.
6. Device AC PASS (iOS 6.9" + Android emulator) · Design nhận zone ids + kit map.
7. **changeScope=`new_page`** · Step 4b / migration **N/A** ở role này · CTX slug native đã tạo.

## 3. Screens / zones (ids only)

| Screen | Zone ids | Note |
|--------|----------|------|
| Hub `/phat-hien` | `TK-02` · `data-des-id=TK-02` | this feature · resolve only |
| Title | `pageTitle` | LargeTitle «Phiếu phát hiện» · lookup `phatHien.hub.title` |
| Loading | `listLoading` | indicator «Đang tải…» |
| Error | `listError` | API message · **cấm** fake |
| Empty | `emptyNoSession` · `emptyTitle` · `emptyHint` · `btnToInspect` | CTA → `/tuan-kiem` |
| Guest | `guestGate` · `guestLogin` | CTA → login |
| Resolve | `resolve.sessionId` | Nav replace (hidden) |

**reviewUrl** = Design next · **peerStdUrl** = — (native · cấm mfeStdUrl) · **filter/toolbar/export/tabs** = **none**.

## 4. Action tree (1 action = 1 feature)

SSOT: `_data-analy/phat-hien-action-tree.md` · **this turn owner = hub only**.

```
home / Field
└── phat-hien                    ← hub · this
    ├── guest → login            ← chrome · không enqueue
    ├── resolve GET sessions     ← in-page · không enqueue
    ├── has session → replace /phat-hien/:sessionId
    │   └── phat-hien-session    ← enqueue
    │       ├── phat-hien-moi
    │       ├── phat-hien-review
    │       ├── phat-hien-sua
    │       └── phat-hien-detail
    └── empty / btnToInspect → /tuan-kiem  ← cite peer
```

| feature | action | enqueue |
|---------|--------|---------|
| `phat-hien` | Hub resolve inspect → list | **this** |
| `phat-hien-session` · `moi` · `review` · `sua` · `detail` | children BY-URL | **pending_confirm** |
| `tuan-kiem` · login · `web-rmms-cam-finding` | peers | **không** overwrite |

Chrome không enqueue: LargeTitle · loading/error/empty · btnToInspect · guest CTA · `?status=` forward.

## 5. Inventory → AC (controlHint)

| id | VN | controlHint | AC |
|----|----|-------------|----|
| pageTitle | Phiếu phát hiện | LargeTitle | LOOKUP `phatHien.hub.title` · Hiển thị |
| listLoading | Đang tải… | Loading | while GET · **cấm** skip |
| listError | (API message) | Text error | fail GET · hub mở · **cấm** fake session |
| emptyTitle | Chưa có đợt | Empty | 0 inspect active |
| emptyHint | Mở đợt tuần kiểm trước khi lập phiếu. | Text | copy analy |
| btnToInspect | Về tuần kiểm | Button primary | → `/tuan-kiem` · tap được offline fail |
| resolve.sessionId | (nav) | Nav replace | first `Tuần kiểm` · keep `?status=` |
| guestLogin | Đăng nhập | Button primary | !auth → login · **cấm** resolve mock |
| export / filter chips / session picker multi | — | **OUT** | **cấm invent** |

## 6. Real-data bind (DoD copy)

| uiField | API |
|---------|-----|
| resolve.sessionId / resolve.patrolType | GET `patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50` · filter client `patrolType=Tuần kiểm` · first match |
| pageTitle / empty* / loading / error / guest | local + lookup · **không** invent hub ctrl |
| btnToInspect / guestLogin / replace list | navigate peers · **không** POST trên hub |

Prefix: `mobile-bff/api/v1` · same paths web · DOMAIN Patrol · **cấm ERP.*** · **cấm** invent PhatHienController.

## 7. Device AC

| Platform | Criteria |
|----------|----------|
| iOS | e2e-qa-mobile sim **6.9"** · LargeTitle + empty/error/guest không clip · safe-area · CTA không che |
| Android | e2e-qa-mobile **emulator** · parity zones · back = pop về Field · không kill app |
| Dual | Cùng §B bind · fail GET → error · empty CTA tuần kiểm · guest login · **cấm** hardcode sessionId |
| E2E | **queued** `/agent-qa*` — role PO **cấm** chạy e2e / start:std |

## 8. Tech factors (PO → Design/Dev)

| Factor | Hub |
|--------|-----|
| GPS / camera / map / biometric / push | n/a trên hub (children) |
| offline | hub mở · fail GET → error · CTA tuần kiểm vẫn tap |
| session mutate / findings write | **no** trên hub · children / `tuan-kiem` |
| token | Keychain / EncryptedSharedPreferences Bearer |
| Query forward | `?status=` deep-link → append khi replace list |

## 9. Gaps tracked (analy)

| ID | PO stance |
|----|-----------|
| GAP-MOB-PH-NAV-01 | Must-fix dual hub route `/phat-hien` · back → Field |
| GAP-MOB-PH-SCR-01 | Design pack + reviewUrl · zone `TK-02` |
| GAP-MOB-PH-API-01 | Mobile.Bff proxy GET sessions · cùng web |
| GAP-MOB-PH-ACT-01 | replace → child session · enqueue siblings |
| GAP-MOB-PH-KIT-01 | loading/empty/error + CTA · **cấm** raw alert |
| GAP-MOB-PH-CTX-01 | **closed** — `docs/context/features/phat-hien.md` |
| GAP-MOB-REAL-01/02 | §B khớp BFF · **cấm** mock session |
| GAP-MOB-ACT-01/02/03/07 | hub only · children riêng · no POST hub |
| GAP-PO-DEMO-RESCAN-01 | Hash skip · **cấm** re-scan demo ở PO |

## 10. OUT of scope (this feature)

- Sibling FIND-L/F/D/review screens — enqueue riêng
- Start/end patrol · POST/PUT findings · capture media
- Invent PhatHien API / ERP.* / mfeStdUrl / WebView / Excel export
- Multi-session picker UI (web = first match)
- Step 4b migration / yarn build / e2e tại PO
- Overwrite peer `tuan-kiem` / `web-rmms-cam-finding`

## 11. Handoff Design

| Need | Value |
|------|-------|
| zones | `TK-02` · pageTitle · listLoading · listError · empty* · btnToInspect · guestLogin |
| kit | LinmLargeTitle · loading indicator · empty + LinmPrimaryButton · error inline/toast |
| dual | iOS + Android prototype paths per STATUS |
| copy | empty/hint/error/guest từ control-hint · real-data §A+§B |
| cấm | export chips · FIND-* chrome · invent multi-pick |

## 12. Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T01:50:00.000Z` |
| versionGate | ok |
| contentHash | sha256:phat-hien-po-hub-20261120a |
| status | done |
| taskId | `task_3eeece0b` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
