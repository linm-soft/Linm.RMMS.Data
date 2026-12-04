# PO — Requirement — cham-cong

| | |
|--|--|
| Feature | `cham-cong` |
| Title | Chấm công |
| Alias | VN · peer EN `attendance` |
| Lane | `mobile` · packKind=`hub` |
| changeScope | `new_page` (hub Chấm công · **cấm** typed CRUD / Kind A–G / erp-form-context) |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Task | `task_ec53b6ab` |
| Prior | data_analy `confirmed` · hash skip `sha256:cham-cong-mobile-hub-20261119` · **cấm** re-scan demo |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only · **cấm** e2e / start:std ở role này) |
| demo | **N/A** · zone `ATT-01` / `#sc-attendance` / `DES-MOB-ATT` |
| peerStdUrl / mfeStdUrl | — · **cấm** |
| Sibling | `cham-cong-report` · `cham-cong-day` · `cham-cong-log` (`pending_confirm` · **cấm** start) |
| Out of scope | invent `/attendance/report\|zones` · ERP.* · Excel/export · Face/NFC · `#sc-supervise*` · gộp sibling screens · demoDays |

## 1. Goal / DoD

Persona tuần đường: hub native dual (iOS + Android) chấm vào GPS + xem 7 ngày gần đây. **1 action = 1 feature** — slug `cham-cong` = hub `#sc-attendance` only. Check-in POST **cùng slug** (`GAP-MOB-ACT-07`). App chỉ `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · WebView · `mfeStdUrl`.

| DoD | Pass when |
|-----|-----------|
| Dual hub | iOS SwiftUI + Android Compose · zone `#sc-attendance` · LargeTitle «Chấm công» · segment 2 · hero · section 7 ngày |
| Appear live | GET `patrol/attendance-logs` → aggregate 7-day · empty `[]` / hero «—» · **cấm** demoDays |
| Chấm vào | GPS → POST · Pattern B (CTA bật · `disabled` chỉ khi `saving`) · 2xx → toast · hero «Đã chấm vào» · refresh |
| GPS deny | `GpsDenyModal` `DES-MOB-GPS-DENY` · **không** POST · **cấm** toast locDeny-only |
| Nav siblings | Báo cáo → push `/cham-cong/report` · day row → `/cham-cong/day/:key` · seg 0 → pop patrol-home |
| Kit reuse | `LinmLargeTitle` · `LinmSegment` · `LinmHeroCard`/`LinmHeroAction` · `LinmSectionLabel` · `LinmListRow` · `LinmToast` |
| BE | Step 4b **N/A** · reuse GET+POST · DOMAIN Patrol |
| QA (queued) | Maestro slug `cham-cong` · sim 6.9" + emulator · **cấm** `yarn e2e-qa` web / `start:std` |

## 2. Screens / zones (1 surface)

| Screen id | Zone | Route | Chrome | Notes |
|-----------|------|-------|--------|-------|
| `ATT-01` | `#sc-attendance` · `data-feature=web-rmms-attendance` | `/cham-cong` · native `/field/attendance` | LargeTitle + segment + hero + list | hub owner |

- tabs: segment Tuần đường \| Chấm công · filter: **none** · export: **none**
- reviewUrl: (Design next) · peerStdUrl: —
- Entry: Field/patrol segment idx **1** Chấm công → push this screen

## 3. Action tree (1 action = 1 feature)

```
field / patrol-home
└── cham-cong                 ← THIS · hub · DES-MOB-ATT · /cham-cong
    ├── (submit) check-in     ← Chấm vào · cùng slug · POST · cấm sibling
    ├── cham-cong-report      ← Báo cáo · push · sibling pending_confirm
    ├── cham-cong-day         ← tap day · push · sibling pending_confirm
    │   └── cham-cong-log     ← nested · pending_confirm
    └── (pop) patrol-home     ← segment Tuần đường · không task mới
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cham-cong` | Hub check-in + 7-day | hub | **this** |
| `cham-cong-report` | Báo cáo | list | pending_confirm · **cấm** start |
| `cham-cong-day` | Day aggregate | list | pending_confirm |
| `cham-cong-log` | Log detail | sheet | pending_confirm |

## 4. Inventory (controlHint · copy analy)

| id | Label VN | controlHint | Required | Bind |
|----|----------|-------------|----------|------|
| largeTitle | Chấm công | LargeTitle | * | static |
| segPatrol | Tuần đường | Segment idx 0 | * | pop patrol-home |
| segAtt | Chấm công | Segment idx 1 | * | owner |
| heroEyebrow | Chấm công theo định vị | Text | * | static |
| heroTitle | Chưa chấm vào / Đã chấm vào | Text | * | GET today / POST |
| heroMeta | Vị trí · Ca · ngày | Text | * | GPS + auth |
| checkIn | Chấm vào | Button primary | * | POST + GPS · Pattern B |
| report | Báo cáo | Button ghost | * | nav sibling |
| section7d | 7 ngày gần đây | SectionLabel | * | static |
| dayRows | weekday date · time · badge | ListRow | * | GET aggregate |
| emptyHero | — | Text | | no log today |
| emptyList | (empty) | EmptyState | | GET `[]` |
| gpsDeny | GpsDenyModal | Modal | | deny · no POST |

## 5. API (sameMobile · DOMAIN Patrol · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `patrol/attendance-logs` | appear · 7-day aggregate · hero today |
| POST | `patrol/attendance-logs` | Chấm vào · GPS body |
| GET | `patrol/attendance-logs/{id}` | sibling log only · **không** bind hub |

Prefix: `mobile-bff/api/v1`. **Cấm** invent `/attendance/report\|zones` · ERP.* · App→RMMS host trực tiếp · Excel.

POST body P1 (reuse peer): `userName` · `route` · `checkInAt` · `lat`/`lng` · `inZone` · `status`.

## 6. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-CC-01 | Appear | Open hub | GET logs · build 7-day · spinner → content |
| AC-CC-02 | GET `[]` | Appear / refresh | hero «—» · empty list · **cấm** demoDays |
| AC-CC-03 | GET fail / offline | Appear | toast · screen **mở** · empty `[]` · **cấm** demo SSOT |
| AC-CC-04 | GPS OK | Tap Chấm vào | POST · saving disable Pattern B · 2xx toast · hero Đã chấm · refresh |
| AC-CC-05 | GPS deny | Tap Chấm vào | `GpsDenyModal` · no POST · **cấm** toast locDeny-only |
| AC-CC-06 | GPS timeout / invalid | Tap Chấm vào | toast locTimeout · no POST |
| AC-CC-07 | Auth / network missing | Tap CTA | Pattern B · bấm mới báo · **cấm** khóa CTA trước |
| AC-CC-08 | POST fail | After GPS | toast checkInFail · keep Chưa chấm |
| AC-CC-09 | Tap Báo cáo | Ghost CTA | push `#sc-attendance-report` / `/cham-cong/report` |
| AC-CC-10 | Tap day row | List row | push `/cham-cong/day/:key` |
| AC-CC-11 | Seg idx 0 | Tap Tuần đường | pop patrol-home · **cấm** reorder |
| AC-CC-12 | Dual parity | iOS + Android | cùng copy zones · label/tab 13 · title ≥16 |
| AC-CC-13 | Token | Any API | Bearer Keychain / Encrypted · chỉ BffPrefix |
| AC-CC-14 | Alert | Any error | **cấm** UIAlert / AlertDialog · toast / in-app modal |
| AC-CC-15 | Safe area | Layout | title + segment + hero + rows không đè notch / home |

## 7. Tech factors

| Factor | Value |
|--------|-------|
| GPS | **yes** · Chấm vào · deny → modal · **cấm** fake |
| camera / map / biometric | no · Face/NFC DEFER |
| offline | list mở · toast · empty `[]` · **cấm** demoDays |
| token | Keychain / Encrypted · Bearer |
| export / filter | **none** |
| alert | **cấm** raw · kit toast / GpsDenyModal |

## 8. Gaps → Design / SA / Dev

| Gap | Owner |
|-----|-------|
| GAP-MOB-CC-NAV-01 dual hub `/cham-cong` · BY-URL · same BFF | Design + Dev |
| GAP-MOB-CC-SCR-01 Design pack dual + reviewUrl · DES-MOB-ATT | Design |
| GAP-MOB-CC-API-01 reuse GET+POST · Step 4b N/A · **cấm invent** | SA + Dev |
| GAP-MOB-CC-EMPTY-01 live-only empty · **cấm** demoDays | Design + Dev |
| GAP-MOB-CC-CTA-01 Pattern B · saving-only disable | Design + Dev |
| Sibling 3× pending_confirm | TL — **cấm** auto start |

## 9. Handoff Design

- Dual iOS + Android prototype · zone `ATT-01` / `#sc-attendance` · inventory §4
- Hero Pattern B + GpsDenyModal + 7-day list · **cấm** export/filter toolbar
- Kit: LargeTitle · Segment · HeroCard/Action · SectionLabel · ListRow · Toast
- Empty live-only · **cấm** demoDays fallback
- Next: `/agent-design-mobile` · chain **không** (roleOnly=po)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:cham-cong-po-req-20261120a |
| status | confirmed |
| taskId | task_ec53b6ab |
| priorAnalyHash | sha256:cham-cong-mobile-hub-20261119 · sha256:cham-cong-mobile-real-20261119 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
