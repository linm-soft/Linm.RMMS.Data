# PO — Requirement — tuan-kiem (mobile hub)

| | |
|--|--|
| Feature | `tuan-kiem` |
| Title | Tuần kiểm (hub) |
| Role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native greenfield · web `InspectHubPage` SSOT) |
| lane | mobile · iOS + Android · BFF `Linm.RMMS.Mobile.Bff` · BE `Linm.RMMS.WebService` |
| route | `/tuan-kiem` · alias `/field/tuan-kiem` |
| demo | **N/A** |
| peer | `tuan-duong` — **cite only · cấm overwrite** · **≠** Activity `cuc/hoat-dong tuan-kiem` |
| taskId | `task_a05ec656` |
| prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` · hash skip |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| status | **done** |
| at | `2026-11-20T05:50:00.000Z` |

**Cấm:** invent `api/v1/tuan-kiem` · ERP.* · mfeStdUrl · typed CRUD / FilterBar / export trên hub · POST begin-shift trên hub · gộp Activity · overwrite `tuan-duong` · mock hero / sample QL.1 · KPI check-in native (GAP-TK-CTX-05) · re-scan demo.

---

## 1. Goal

Native dual (iOS + Android) ship **hub Tuần kiểm** parity web `InspectHubPage`: live sessions (active self + ended today) + start-options, hero + CTA mở/thêm ca + assigned + work grid ×6 + active/ended lists. **Không** mutate session trên hub — POST = sibling `tuan-kiem-mo-dot`. CTA/nav → BY-URL siblings.

## 2. DoD (PO)

1. Hub mở với **data thật** GET `patrol/sessions` (active self · ended day self|staff · `patrolType=Tuần kiểm`) + GET `patrol/sessions/start-options` — **cấm** in-app mock SSOT (`GAP-MOB-REAL-02`).
2. Empty → `—` / empty states · load fail → Toast + error block · hub vẫn mở · **cấm** alert.
3. No active → hero idle + CTA **Mở ca** → mo-dot · work tiles warn `needSession`. 1 active → hero live + CTA **Thêm ca** · work dùng chosen. N active → hero multi · pick card · warn `pickSession` trước work.
4. Native **ẩn** check-in KPI / `checkInCount` meta (GAP-TK-CTX-05) · empty fields → `—` · live DTO only.
5. Staff → ended audience=staff; ordinary → self. Assigned row → mo-dot + `start`. Active/ended row → detail. Work `tan-suat` không cần session; các work khác cần chosen.
6. 1 action = 1 feature (action-tree) · siblings `pending_confirm` — **không** gộp sheet trên hub · **không** POST/PUT/findings trên hub.
7. Device AC PASS (iOS 6.9" + Android emulator) · Design nhận zone ids + kit map.
8. **changeScope=`new_page`** · Step 4b / migration **N/A** ở role này.

## 3. Screens / zones (ids only)

| Screen | Zone ids | Note |
|--------|----------|------|
| Hub `/tuan-kiem` | `#sc-tuan-kiem` · web `TK-00` | this feature |
| Hero | `inspect-hero` · idle / multi / live · route / chainage / codePerson | live DTO |
| CTA | `btn-open-inspect` | Mở ca / Thêm ca → mo-dot |
| Assigned | `inspect-assigned-routes` | start-options · state start |
| Work | `inspect-work` · bao-ve / hu-hong / atgt / nhat-ky / tan-suat / tam-dung | QuickGrid ×6 |
| Active | `inspect-active` | CardList → detail |
| Ended | `inspect-ended` | List + badge Xong |
| Banner/toast | needSession / pickSession / loadFail | Toast · **cấm** alert |

**reviewUrl** = Design next · **peerStdUrl** = — (native · cấm mfeStdUrl).

## 4. Action tree (1 action = 1 feature)

SSOT: `_data-analy/tuan-kiem-action-tree.md` · **this turn owner = hub only**.

```
tuan-kiem (hub · this)
├── tuan-kiem-mo-dot
├── tuan-kiem-detail
├── tuan-kiem-nhom
├── tuan-kiem-viec          ← từ nhom · không trên hub
├── tuan-kiem-so
├── tuan-kiem-so-line       ← từ so
├── tuan-kiem-ket-ca        ← tam-dung
├── tuan-kiem-diem-tuan     ← từ detail · không trên hub
└── tan-suat
```

| feature | action | enqueue |
|---------|--------|---------|
| `tuan-kiem` | Field hub tuần kiểm | **this** |
| `tuan-kiem-mo-dot` · `detail` · `nhom` · `viec` · `so` · `so-line` · `ket-ca` · `diem-tuan` · `tan-suat` | siblings BY-URL | **pending_confirm** |

Chrome không enqueue: LargeTitle · section labels · banner/toast · foot/watermark (**cấm** ship).

## 5. Inventory → AC (controlHint)

| id | VN | controlHint | AC |
|----|----|-------------|----|
| pageTitle | Tuần kiểm | LargeTitle | LOOKUP `patrolType.inspect` · Hiển thị |
| heroIdle | Chưa mở ca | Empty Hero | no active · CTA Mở ca |
| heroMulti | Ca đang kiểm | Text | items>1 · chưa pick |
| heroLive | Ca đang kiểm | HeroCard | tap → detail · route/chainage/code·person live |
| btnOpenInspect | Mở ca / Thêm ca | PrimaryButton | → mo-dot · label Thêm khi đã có ca |
| assigned.* | Tuyến được giao | ListRow | GET start-options · → mo-dot + start |
| work.bao-ve/hu-hong/atgt | Nhóm việc | Tile | → nhom group=* · needSession nếu chưa chosen |
| work.nhat-ky | Nhật ký | Tile | → so · need chosen |
| work.tan-suat | Tần suất | Tile | → `/tan-suat` · **không** cần session |
| work.tam-dung | Tạm dừng | Tile | → ket-ca?action=tam-dung · need chosen |
| active.* | Đợt đang kiểm | CardList | pick + → detail · **ẩn** checkInCount |
| ended.* | Đã kết thúc hôm nay | ListRow+badge | badge Xong · audience staff\|self |
| emptyActive / emptyEnded | Empty | Empty | copy analy |
| toast.* | load / needSession / pickSession | Toast | **cấm** alert · **cấm** mock rows |

## 6. Real-data bind (DoD copy)

| uiField | API |
|---------|-----|
| hero.* / active.* / ended.* | GET `patrol/sessions` active self · done+day self\|staff · `patrolType=Tuần kiểm` |
| assigned.* | GET `patrol/sessions/start-options?patrolType=Tuần kiểm` |
| btnOpenInspect / assigned / work* / active / ended | navigate siblings · **không** invent hub ctrl · **không** POST trên hub |

Prefix: `mobile-bff/api/v1` · same paths web · **cấm ERP.*** · **cấm** invent `TuanKiemController`.

## 7. Device AC

| Platform | Criteria |
|----------|----------|
| iOS | e2e-qa-mobile sim **6.9"** · LargeTitle + Hero + Primary + assigned/work/active/ended không clip · safe-area · Toast không che CTA |
| Android | e2e-qa-mobile **emulator** · parity zones · back = pop sibling không kill hub · Toast Material |
| Dual | Cùng §B bind · **ẩn** check-in KPI · empty=`—` · fail GET → toast · hub vẫn mở |
| E2E | **queued** `/agent-qa*` — role PO **cấm** chạy e2e / start:std |

## 8. Tech factors (PO → Design/Dev)

| Factor | Hub |
|--------|-----|
| GPS / camera / map / biometric / push | no trên hub (siblings) |
| offline | hub mở · fail GET → toast · **cấm** demo bind · **không** badge offline P1 |
| session mutate | **no** trên hub · POST = `tuan-kiem-mo-dot` · PUT ket-ca = sibling |

## 9. Gaps tracked (analy)

| ID | PO stance |
|----|-----------|
| GAP-MOB-TK-HUB-01..05 | Must-fix native hub RO / BFF patrol / sibling nav / no CRUD / live DTO · ẩn check-in |
| GAP-TK-CTX-05 | Native **ẩn** check-in KPI (web còn meta) |
| GAP-MOB-ACT-07 | **OUT** FilterBar/export/typed CRUD trên hub |
| GAP-MOB-REAL-01/02 | §B khớp BFF · **cấm** mock |
| GAP-PO-DEMO-RESCAN-01 | Hash skip · **cấm** re-scan demo ở PO |

## 10. OUT of scope (this feature)

- Sibling screens (mo-dot, detail, nhom, viec, so, so-line, ket-ca, diem-tuan, tan-suat) — enqueue riêng
- Activity lists `cuc-tuan-tuan-kiem` / `hoat-dong-tuan-tuan-kiem` / `giam-sat-tuan-kiem`
- Invent TuanKiemController / ERP.* / mfeStdUrl / POST sessions trên hub
- Step 4b migration / yarn build / e2e tại PO
- Overwrite peer `tuan-duong`

## 11. Handoff Design

| Need | Value |
|------|-------|
| zones | `TK-00` / `inspect-*` / `btn-open-inspect` · `#sc-tuan-kiem` |
| kit | LinmLargeTitle · LinmHeroCard · LinmPrimaryButton · LinmListRow · quick grid tiles · LinmToast |
| dual | iOS + Android prototype paths per STATUS |
| copy | needSession / pickSession / loadFail / dash `—` từ real-data |
| peer | cite `tuan-duong` hub parity pattern · **cấm** overwrite · **cấm** copy segment tuần đường |
| full | control-hint + real-data + action-tree + bff abs paths dưới |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T05:50:00.000Z |
| versionGate | ok |
| analyContentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
