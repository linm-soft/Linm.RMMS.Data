# Control hint — cham-cong (hub · `/cham-cong`)

| | |
|---|---|
| feature | `cham-cong` |
| title | Chấm công |
| kind | `hub` |
| packKind đề xuất | `hub` (STATUS · BY-URL `/cham-cong`) |
| changeScope | `new_page` (native greenfield VN alias · peer EN `attendance` · **cấm** typed CRUD) |
| status | **done** |
| taskId | `task_aeaa739b` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `ATT-01` `/cham-cong` · native cite `#sc-attendance` / `DES-MOB-ATT` |
| ctx | **peer** `docs/context/features/attendance.md` + `web-rmms-attendance.md` · path `cham-cong.md` **MISSING** (alias VN) |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `cham-cong` → `/cham-cong` · hub |
| urlMap | native `/field/attendance` · siblings `/cham-cong/report` · `/day/:key` · `/log/:id` |
| map | `docs/html-to-native-map.md` · DES-MOB-ATT |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T17:05:00.000Z` |
| thisAction | **Hub Chấm công** only · hero Chấm vào + 7-day history · **không** gộp supervise / zone / Face-NFC |
| parent | Field hub / patrol segment **Chấm công** |
| peer | `cham-cong-report` · `cham-cong-day` · `cham-cong-log` · EN `attendance*` |

**Cấm:** invent `api/v1/attendance/*` report/zones · ERP.* · mfeStdUrl · typed CRUD · Excel toolbar/export · demoDays/demoHero fallback · gộp `#sc-supervise*` · Face/NFC P1.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`cham-cong-bff-endpoints.md`](cham-cong-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`cham-cong-real-data.md`](cham-cong-real-data.md) | 6b bind §A–§F |
| [`cham-cong-action-tree.md`](cham-cong-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|----|------|
| 1 | Hub page | `ATT-01` · `#sc-attendance` · `data-feature=web-rmms-attendance` | hero + 7-day |
| — | Segment (entry) | patrol: Tuần đường / **Chấm công** | idx 1 = owner · idx 0 pop parent |
| — | Filter bar | `filter: none` | hub **không** filter bar |
| — | Toolbar export | `export: none` | **cấm** Excel / toolbar export |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX + live API) | Surface |
|----|------------------------|----------------------|---------|
| GAP-MOB-CC-NAV-01 | EN `attendance` hub shipped · VN slug `cham-cong` queue | Dual hub `/cham-cong` · BY-URL hub · same BFF | entry · hub |
| GAP-MOB-CC-SCR-01 | Web `AttendanceHubPage` · DES-MOB-ATT | Design pack dual + reviewUrl | screen |
| GAP-MOB-CC-API-01 | GET+POST `patrol/attendance-logs` **DONE** | Reuse · Step 4b **N/A** · **cấm invent** report/zones | data |
| GAP-MOB-CC-EMPTY-01 | Legacy demoDays fallback | Live-only · empty `[]` / hero «—» | empty |
| GAP-MOB-CC-CTA-01 | Pattern B submit | CTA luôn bật · `disabled` chỉ khi `saving` · GPS deny = bấm mới báo | hero |

## UI control — `#sc-attendance` / ATT-01

| Field / zone | controlHint | Kit (iOS + Android cùng turn) | Native |
|--------------|-------------|-------------------------------|--------|
| largeTitle | LargeTitle | `LinmLargeTitle` | «Chấm công» |
| segPatrol | Segment | `LinmSegment` idx **0** | pop → patrol-home |
| segAtt | Segment | `LinmSegment` idx **1** | this screen owner |
| hero | HeroCard | `LinmHeroCard` | status + GPS meta |
| btnCheckIn | HeroAction primary | `LinmHeroAction` | POST + GPS · Pattern B |
| btnReport | HeroAction ghost | `LinmHeroAction` | push `cham-cong-report` |
| section7d | SectionLabel | `LinmSectionLabel` | «7 ngày gần đây» |
| dayRows | ListRow + badge | `LinmListRow` | GET → day aggregate · tap → day |
| emptyHero | Text | caption | «—» when no log today |
| emptyList | EmptyState | list empty | `[]` · **cấm** demoDays |
| gpsDeny | Modal | `GpsDenyModal` `DES-MOB-GPS-DENY` | deny · **không** POST |

## Fields (hub)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chấm công | LargeTitle | * | static | — |
| heroEyebrow | Chấm công theo định vị | Text | * | static | — |
| heroTitle | Chưa chấm vào / Đã chấm vào | Text | * | state / GET today | after POST → Đã chấm |
| heroMeta | Vị trí · Ca · ngày | Text | * | GPS / auth | ± accuracy |
| checkIn | Chấm vào | Button primary | * | POST | Pattern B · saving disable |
| report | Báo cáo | Button ghost | * | nav | → `cham-cong-report` |
| days[].title | CN 10/08 | Text | * | aggregate CheckInAt | weekday + date |
| days[].sub | 07:05 – 16:40 / — | Text | | logs | time range |
| days[].badge | Đủ công / Nghỉ / Lệch zone | Badge | * | Status / InZone | green / gray / warn |

## Tech factors

| Factor | cham-cong | Note |
|--------|-----------|------|
| GPS | **yes** | Chấm vào · deny → modal · **cấm** fake |
| camera | no | |
| offline | list vẫn mở | GET fail → toast · empty `[]` · **cấm** demo SSOT |
| map | no | hub · map = report P2 / sibling |
| biometric | no | Face/NFC **DEFER** |
| token | Keychain / Encrypted | Bearer Mobile.Bff |
| export | **none** | pack hub · toolbar theo web = none |

## Hành vi

| Case | UI |
|------|-----|
| Appear | GET `patrol/attendance-logs` · build 7-day · live-only |
| Tap Chấm vào | GPS → POST · success toast · refresh hero/list |
| GPS deny | `GpsDenyModal` · **không** POST · **cấm** toast locDeny-only |
| Missing auth / network | Pattern B · bấm mới báo · **cấm** khóa CTA trước |
| Tap Báo cáo | push `#sc-attendance-report` / `/cham-cong/report` |
| Tap day row | push `#sc-attendance-day` / `/cham-cong/day/:key` |
| Segment 0 | pop patrol-home |
| GET empty | hero «—» · list `[]` |
| GET fail | toast error · screen **mở** |

## Không có trên slug `cham-cong` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| `#sc-supervise*` / monitor list | feature riêng |
| Zone Kind D / geo-fence admin | P2 · API zones **MISSING** |
| Face / NFC / QR | GAP-ATT-FACE DEFER |
| Excel / toolbar export | **cấm** |
| Dedicated `/attendance/report\|summary\|zones` | MISSING · **cấm invent** |

## UNCLEAR

**none** — peer CTX `attendance.md` + BY-URL `/cham-cong` + live `AttendanceLogsController` · `cham-cong.md` path missing = alias only (không block).

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cham-cong` / **hub** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cham-cong-bff-endpoints.md` |
| Action tree | `cham-cong-action-tree.md` |
| Real-data | `cham-cong-real-data.md` |
| Next | `/agent-po-mobile` · **cấm** start trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:05:00.000Z |
| contentHash | sha256:cham-cong-mobile-hub-20261119 |
| bffContentHash | sha256:cham-cong-mobile-bff-20261119 |
| ctxCite | attendance.md + web-rmms-attendance.md + BY-URL cham-cong |
| sourceKind | peer_ctx · demo N/A |
