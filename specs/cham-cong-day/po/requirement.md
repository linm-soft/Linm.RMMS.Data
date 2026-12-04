# PO — Requirement — cham-cong-day

> Status: **confirmed** · autoApprove=ON · task `task_00c6943b`  
> Role: `/agent-po-mobile` · lane `mobile` · packKind `list`  
> Prior: data_analy **confirmed** · hash skip · peer CTX `attendance-day.md`

| | |
|--|--|
| Feature | `cham-cong-day` |
| Title | Chi tiết ngày công |
| Alias VN | `cham-cong-day` · peer EN `attendance-day` |
| changeScope | `new_page` (native greenfield · **cấm** typed CRUD) |
| packKind | **`list`** (chốt BY-URL `/cham-cong/day/:key` + STATUS · **không** sheet) |
| Surface | Full screen `#sc-attendance-day` · `DES-MOB-ATT-DAY` |
| Entry | Hub `cham-cong` · tap 7-day row · pass `dayKey` + `dayTitle` |
| Form pattern | summary + log list · filter=none · export=none · **RO** |
| Domain | Patrol · Mobile.Bff · **cấm ERP.*** · **cấm mfeStdUrl** |
| Demo | **N/A** · live-only · **cấm** demoDays / re-scan |

## 1. Goal (DoD)

User từ hub Chấm công → tap 1 ngày trong 7 ngày → mở Chi tiết ngày công → xem summary (badge · khoảng giờ · tuyến · số lần) + danh sách lần chấm (live GET) → tap 1 lần → push `cham-cong-log`. Empty = Nghỉ · fail = empty + toast · back = pop hub.

## 2. Screens / zones

| Screen | id | Kit | Notes |
|--------|-----|-----|-------|
| Day detail | `#sc-attendance-day` · DES-MOB-ATT-DAY | TopBar + List | dual iOS + Android cùng turn |
| Parent hub | `#sc-attendance` · DES-MOB-ATT | — | entry / back only · **không** implement hub |
| Sibling log | `#sc-attendance-log` (BY-URL) | — | nav target · **cấm** start sibling |

### Control inventory (bind)

| id | label | controlHint | Source / rule |
|----|-------|-------------|----------------|
| navBack | Chấm công | BackButton | pop hub |
| title | Chi tiết ngày công | TopBar | fixed |
| dayHero | dayTitle | Text ≥24 | nav `dayTitle` / format `E dd/MM` từ dayKey |
| dayBadge | Đủ công / Nghỉ / Đã chấm / Lệch zone | Badge | 0=Nghỉ · 1=Đã chấm · ≥2=Đủ công · any InZone=false → Lệch zone (P1 optional) |
| rowRange | Khoảng giờ | ListRow | min/max CheckInAt · 0→«—» · 1→HH:mm · ≥2→min–max |
| rowRoute | Tuyến · ca | ListRow | first log `Route` · missing→«—» · **cấm** invent |
| rowCount | Số lần chấm | ListRow | `{n} lần chấm` |
| sectionLogs | Các lần chấm | SectionLabel | hide khi empty |
| logRows | time · sub · badge | ListRow | CheckInAt asc · tap → cham-cong-log |
| emptyDay | Không có lần chấm trong ngày | EmptyChrome | Nghỉ |
| toastErr | (lỗi) | Toast | GET fail · **cấm** fake 200 |

## 3. Action tree (1 action = 1 feature)

```
field / patrol-home
└── cham-cong                         ← hub · entry only
    └── cham-cong-day                 ← **THIS** · Chi tiết ngày công
        └── cham-cong-log             ← tap log · sibling · cấm start
```

| Action | Owner | Enqueue |
|--------|-------|---------|
| Tap day row → day detail | `cham-cong-day` | **this** |
| Appear GET + bind | same slug | chrome · không sibling |
| Tap log row | `cham-cong-log` | pending_confirm · **cấm** start |
| Back | chrome | pop hub |
| POST Chấm vào / report / supervise GetById | other | **OUT** |

## 4. API / data (reuse analy · **cấm invent**)

| Call | Path | Bind |
|------|------|------|
| GET list | `mobile-bff/api/v1/patrol/attendance-logs` | client filter `dayKey` · `AttendanceLogDto` |
| Write | — | **none** · RO |
| Step 4b | **N/A** | API live |

**OUT:** invent `attendance-day` / `cham-cong-day` path · ERP.* · POST/PUT/DELETE · Excel · GetById primary · mfeStdUrl.

## 5. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-NAV-01 | Hub 7-day visible | Tap day row | Push `#sc-attendance-day` · title «Chi tiết ngày công» · dayHero từ nav |
| AC-NAV-02 | Day open · thiếu dayKey | Appear | Toast · pop hub |
| AC-NAV-03 | Day open | Back | Pop `#sc-attendance` |
| AC-DATA-01 | BFF OK · ≥1 log dayKey | Appear | Badge/range/route/count đúng · logRows sort asc |
| AC-DATA-02 | BFF OK · 0 log | Appear | Badge Nghỉ · EmptyChrome · **không** demo T7/CN |
| AC-DATA-03 | BFF fail | Appear | Empty + toast · screen mở · **không** fake ok / demo SSOT |
| AC-DATA-04 | Log thiếu Route/Status | Bind | «—» · **không** invent QL.1 / Đúng tuyến |
| AC-LOG-01 | ≥1 log row | Tap log | Push `/cham-cong/log/:id` · **không** implement log screen trong task này |
| AC-PACK-01 | Dual native | Review | packKind **list** · full screen · filter=none · export=none |
| AC-OUT-01 | Day screen | Inspect | **Không** hero POST · segment · Excel · map · Face/NFC · ERP.* |

### Device matrix

| Platform | Target | Notes |
|----------|--------|-------|
| iOS | e2e-qa-mobile sim 6.9" | LinmTopBar · LinmListRow · LinmBadge · LinmEmptyChrome · LinmToast |
| Android | e2e-qa-mobile emulator | cùng control map · back icon-only OK |

## 6. Gaps (handoff Design / SA)

| ID | Decision |
|----|----------|
| GAP-MOB-CCD-NAV-01 | Dual route `/cham-cong/day/:key` · same BFF |
| GAP-MOB-CCD-SCR-01 | Design dual VN + reviewUrl · cite DES-MOB-ATT-DAY |
| GAP-MOB-CCD-API-01 | Reuse GET list · Step 4b N/A |
| GAP-MOB-CCD-EMPTY-01 | Live-only · **cấm** demoDays |
| GAP-MOB-CCD-PACK-01 | **Chốt `list`** (BY-URL) · **không** peer `sheet` |
| GAP-MOB-CCD-LOG-01 | Tap → push cham-cong-log · sibling pending |

## 7. Non-goals (OUT)

- Hub hero / segment / POST Chấm vào  
- `cham-cong-report` · `#sc-supervise*` / GetById  
- Typed CRUD · Excel · map embed · biometric · GPS request  
- Re-scan demo / crawl CTX (`GAP-PO-DEMO-RESCAN-01`)  
- `yarn build` / e2e / start:std ở role PO  

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| DoD | AC-NAV/DATA/LOG/PACK PASS · dual native kit map |
| Prototype | `prototype/ios/index.html` · `prototype/android/index.html` · zone `#sc-attendance-day` |
| UX | `ui/ux-analy.md` · `ui/design.md` · control-map khớp §2 |
| Cấm | export toolbar · filter bar · sheet surface · demo seed UI |
| Next role | `/agent-design-mobile` · autoApprove ON · **cấm** start Dev/QA trong task PO |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T02:05:39.000Z` |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-po-req-20261120 |
| taskId | `task_00c6943b` |
| priorAnalyHash | sha256:cham-cong-day-control-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
