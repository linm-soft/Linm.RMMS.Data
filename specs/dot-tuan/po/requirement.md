# PO — Requirement — dot-tuan (mobile hub)

| | |
|--|--|
| Feature | `dot-tuan` |
| Title | Kết ca (đợt D hub) |
| Role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native greenfield · web `WaveDHubPage` SSOT) |
| lane | mobile · iOS + Android · BFF `Linm.RMMS.Mobile.Bff` · BE `Linm.RMMS.WebService` |
| route | `/dot-tuan` |
| demo | **N/A** |
| peer | `tuan-duong` · `web-rmms-mobile-d` — **cite only · cấm overwrite** |
| taskId | `task_c78d2426` |
| prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| status | **done** |
| at | `2026-11-20T03:10:00.000Z` |

**Cấm:** invent `api/v1/dot-tuan` · ERP.* · mfeStdUrl · typed CRUD / FilterBar / export trên hub · PUT/POST sessions·petitions trên hub · gộp Activity `cuc/hoat-dong` · overwrite `tuan-duong` / sibling ket-ca·kien-nghi* · mock session / sample QL.* · re-scan demo.

---

## 1. Goal

Native dual (iOS + Android) ship **hub Kết ca đợt D** parity web `WaveDHubPage` zone `D-00`: resolve ca tuần đường đang tuần (GET live) → card RO + CTA **Kết ca / bàn giao / tạm dừng** · lối **Sổ kiến nghị** · shortcut **Tuần kiểm**. Hub **RO only** — sibling owns PUT/POST.

## 2. DoD (PO)

1. Hub mở với **data thật** GET `patrol/sessions?status=Đang tuần&audience=self` · client pick first `patrolType=Tuần đường` — **cấm** in-app mock session (`GAP-MOB-REAL-02`).
2. Empty → emptyTitle/hint · load fail → Banner/Toast · hub vẫn mở · **cấm** fake 200 card.
3. Active → card code · status/paused chip · route (`—` nếu trống) · chainage (ẩn nếu trống) · primary CTA.
4. Primary → `tuan-duong-ket-ca` · ghost petitions → `kien-nghi` · ghost inspect → `tuan-kiem` · Back → `tuan-duong` — **không** embed form/list trên hub.
5. 1 action = 1 feature (action-tree) · siblings `pending_confirm` — **không** gộp sheet.
6. Device AC PASS (iOS 6.9" + Android emulator) · Design nhận zone ids + kit map.
7. **changeScope=`new_page`** · Step 4b / migration **N/A** ở role này.

## 3. Screens / zones (ids only)

| Screen | Zone ids | Note |
|--------|----------|------|
| Hub `/dot-tuan` | `#sc-dot-tuan` · web `D-00` | this feature |
| Boot | loading · error Banner · emptyTitle/emptyHint | live GET |
| Card | `card.code` · `card.status` · `card.route` · `card.chainage` | PatrolSessionDto RO |
| CTA | `btnClose` · `btnPetitions` · `btnInspect` | nav siblings |
| Shell | pageTitle **Kết ca** · Back → tuan-duong | chrome |

**reviewUrl** = Design next · **peerStdUrl** = — (native · cấm mfeStdUrl).

## 4. Action tree (1 action = 1 feature)

SSOT: `_data-analy/dot-tuan-action-tree.md` · **this turn owner = hub only**.

```
dot-tuan (hub · this)
├── tuan-duong-ket-ca      ← btnClose
├── kien-nghi              ← btnPetitions
├── kien-nghi-moi          ← từ list · không trên hub
├── kien-nghi-detail       ← từ list · không trên hub
├── tuan-kiem              ← btnInspect (peer hub)
└── tuan-duong             ← Back PEER_A_HUB · cite
```

| feature | action | enqueue |
|---------|--------|---------|
| `dot-tuan` | Hub kết ca đợt D | **this** |
| `tuan-duong-ket-ca` · `kien-nghi` · `kien-nghi-moi` · `kien-nghi-detail` · `tuan-kiem` | sibling / peer | **pending_confirm** |
| `tuan-duong` | Back / Field hub | cite only |

Chrome không enqueue: shell title · loading/error/empty copy · card RO fields.

## 5. Inventory → AC (controlHint)

| id | VN | controlHint | AC |
|----|----|-------------|----|
| pageTitle | Kết ca | NavTitle | LOOKUP · shell |
| loading | Đang tải… | Status | GET boot |
| error | (api message) | Banner | fail · **cấm** alert |
| emptyTitle | Chưa có ca đang tuần | Empty | !session / no road |
| emptyHint | Mở ca tuần đường trước khi kết ca / bàn giao. | Text | |
| card.code | Mã ca | Text RO | session.code · **cấm** sample |
| card.status | Đang tuần / Tạm dừng / … | Chip RO | status · isPaused → Tạm dừng |
| card.route | Tuyến | Text RO | trống → `—` |
| card.chainage | Lý trình | Text RO | derived note · ẩn nếu trống |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | → tuan-duong-ket-ca · enabled khi có session |
| btnPetitions | Sổ kiến nghị | SecondaryButton | → kien-nghi |
| btnInspect | Tuần kiểm (phiếu / giao BDTX) | SecondaryButton | → tuan-kiem |
| toast.loadFail | Không tải ca | Toast | catch · session=null |

## 6. Real-data bind (DoD copy)

| uiField | API |
|---------|-----|
| loading / error / empty / card.* | GET `patrol/sessions` (active self) · client filter road · derived chip/chainage |
| btnClose / btnPetitions / btnInspect | navigate siblings · **không** invent hub ctrl · **không** PUT/POST trên hub |
| offline (optional) | OS net banner · **cấm** fake session |

Prefix: `mobile-bff/api/v1` · same paths web · **cấm ERP.*** · Step 4b N/A.

## 7. Device AC

| Platform | Criteria |
|----------|----------|
| iOS | e2e-qa-mobile sim **6.9"** · NavTitle + card + Primary/Ghost block không clip · safe-area · Toast/Banner không che CTA |
| Android | e2e-qa-mobile **emulator** · parity zones · system back = pop sibling không kill hub · Material Toast |
| Dual | Cùng §B bind · empty/fail không ship mock card · paused chip + CTA vẫn mở ket-ca |
| E2E | **queued** `/agent-qa*` — role PO **cấm** chạy e2e / start:std |

## 8. Tech factors (PO → Design/Dev)

| Factor | Hub |
|--------|-----|
| GPS / camera / map / biometric / push | n/a trên hub (siblings) |
| offline | banner + queue · fail GET → toast · **cấm** fake 200 |
| session mutate | **none** trên hub · PUT ket-ca / petitions = sibling |
| token | Keychain / Encrypted Bearer |

## 9. Gaps tracked (analy)

| ID | PO stance |
|----|-----------|
| GAP-MOB-DT-HUB-01..05 | Must-fix native hub RO / BFF patrol / sibling nav / no CRUD / CTX |
| GAP-MOB-DT-PEER-01 | reuse Patrol API · **cấm** fork DTO / overwrite siblings |
| GAP-MOB-ACT-07 | **OUT** FilterBar/export/typed CRUD trên hub |
| GAP-MOB-REAL-01/02 | §B khớp BFF · **cấm** mock |

## 10. OUT of scope (this feature)

- Sibling screens (`tuan-duong-ket-ca`, `kien-nghi*`, `tuan-kiem`) — enqueue riêng
- Activity lists `cuc-*` / `hoat-dong-*`
- Invent DotTuanController / ERP.* / mfeStdUrl
- PUT `patrol/sessions/{id}` · POST petitions trên slug hub
- Step 4b migration / yarn build / e2e tại PO
- Re-scan demo HTML / crawl DemoRoot (`GAP-PO-DEMO-RESCAN-01`)

## 11. Handoff Design

| Need | Value |
|------|-------|
| zones | `D-00` · `#sc-dot-tuan` · card.* · btnClose/Petitions/Inspect · empty/loading/error |
| kit | NavTitle · Status · Banner · EmptyState · Chip · Text RO · PrimaryButton · SecondaryButton · Toast |
| dual | iOS + Android prototype paths per STATUS |
| copy | empty + loadFail + dash `—` từ real-data Demo rows |
| peer | cite `tuan-duong` / wave D · **cấm** overwrite |
| full | control-hint + real-data + action-tree + bff abs paths dưới |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:10:00.000Z |
| versionGate | ok |
| analyContentHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
