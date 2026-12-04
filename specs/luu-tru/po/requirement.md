# PO — Requirement — luu-tru (mobile list · OfflineQueue `/luu-tru`)

| Field | Value |
|-------|-------|
| feature | `luu-tru` |
| title | [Mobile] Lưu trữ · Dữ liệu lưu trữ |
| this role | `po` · `/agent-po-mobile` |
| changeScope | **`new_page`** |
| packKind | **`list`** (phone list · segment local · **không** Kind B FilterBar/Export) |
| stack | `native_dual` |
| thisAction | **List Dữ liệu lưu trữ** route `/luu-tru` · zones `DES-MOB-PAT-OFFLINE*` · sync = **replay** pending → POST check-ins · **cấm** gộp check-in live / incident form |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_2cc6cbc7` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA/Review tự confirm khi tới lượt · turn này **không** chain |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** e2e / start:std ở role PO |
| prior | data_analy **confirmed** · compact `handoff/data_analy-compact.md` · control-hint + real-data · contentHash `sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507` · **hash skip** · **cấm** re-scan demo |
| peer | `patrol-offline` / `web-rmms-offline` — **reuse** chrome+API · **cấm** fork DTO · **cấm** overwrite peer analy |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-19T11:54:12.000Z` |
| taskId | `task_2cc6cbc7` |

**Cấm:** invent `GET …/queue` / `PatrolOfflineController` · clear queue sau offline-batch không verify DB · ERP.* · `mfeStdUrl` · WebView HTML · native alert · re-seed demo sau sync · typed CRUD · Export toolbar · Step 4b `/new-endpoint` · overwrite peer `patrol-offline-*`.

## 1. Goal

Màn **Dữ liệu lưu trữ** native dual greenfield slug `luu-tru` (BY-URL web `OfflineQueuePage`): xem hàng đợi local khi mất sóng; khi có mạng **replay** từng điểm tuần pending → `POST …/patrol/sessions/{sessionId}/check-ins` (apply DB thật). Optional `POST …/integration/sync/offline-batch` = **receipt** sau replay OK — **không** thay thế apply. Persona: Tuần đường. App chỉ `{BffBase}/mobile-bff/api/v1/…`.

**1 action = 1 feature.** Slug `luu-tru` = list `DES-MOB-PAT-OFFLINE` route `/luu-tru` (alias `/offline` → cùng surface peer). **Cấm** gộp check-in live / incident form (`GAP-MOB-ACT-01`). **Không** child form/sheet (`GAP-MOB-ACT-02`=none).

## 2. changeScope `new_page` · Current vs New

| Aspect | Current | New (DoD) |
|--------|---------|-----------|
| changeScope | slug draft / peer surface | `new_page` · native route `/luu-tru` |
| Surface | peer `#sc-patrol-offline` chrome | Same zones dual · **reuse** peer kit · **không** fork |
| List data | — | Local store only · **cấm** GET queue |
| Tap **Đồng bộ** | — | Replay từng `kind=checkIn` → POST check-ins · xóa item **chỉ khi** 2xx · **không mất** fail |
| OfflineBatch | — | Optional receipt **sau** OK · `RecordCount` = số apply 2xx |
| Queue payload | — | `sessionId` + wire `CreatePatrolCheckInRequest` fields |
| Incident rows | — | P1 filter keep · P2 replay `POST incident/incidents` khi có `incidentBody` · **cấm** clear-all |
| Auto reconnect | — | `observeOnline` false→true + cold start + login → `syncPending` |
| Toolbar | — | **Đồng bộ** only · **không** Export (`GAP-MOB-LT-EXPORT-01`) |
| Step 4b | N/A | **N/A** — reuse live endpoints · **cấm** invent |

PackKind **list**. Visual SSOT = peer dual chrome / web OfflineQueuePage — Design **vẽ** prototype ios+android zones `DES-MOB-PAT-OFFLINE*` (SEG · BANNER · CARD · empty · NAV sync).

## 3. DoD (đo được)

1. Dual native route `/luu-tru`: nav **Trang Chủ** · title **Dữ liệu lưu trữ** · trailing **Đồng bộ** · segment 2 · banner yếu sóng · cards · EmptyChrome — parity peer.
2. Segment **0** Điểm tuần mất sóng · **1** Sự cố mất sóng — **cấm** đổi thứ tự (`GAP-TAB-01` N/A shell · seg order fixed).
3. Banner online/weak + pending khi pending>0 trên tab · ẩn khi empty.
4. Card: title · location · status **Chờ gửi** · time · content optional.
5. **Sync (HARD):** Tap **Đồng bộ** **hoặc** `isOnline` false→true (cold start / login / scene) khi online → for each pending `checkIn` có `sessionId`+body: `POST mobile-bff/api/v1/patrol/sessions/{sessionId}/check-ins` · for each pending `incident` có `incidentBody`: `POST mobile-bff/api/v1/incident/incidents` · remove local **chỉ** khi HTTP 2xx · toast **Đã đồng bộ N bản ghi** (N=apply OK) · mutex join tap+auto · **cấm** clear-all · **cấm** native alert · **cấm** coi offline-batch là apply.
6. Sync offline / fail → toast · **giữ** queue · **cấm** clear.
7. Partial fail → giữ item lỗi · **cấm** xóa fail.
8. Optional sau ≥1 apply OK: `POST integration/sync/offline-batch` receipt — fail receipt **không** rollback OK · **không** clear thêm.
9. Guest: Empty+CTA **Đăng nhập…** · disable sync.
10. Entry reuse (cấm reimplement hub): Home tile **Lưu trữ** · Me **Hàng đợi mất sóng** (+ badge pending) · patrol quick **Lưu trữ** → `luu-tru`.
11. Local store UserDefaults / SharedPreferences|Room — payload đầy đủ (§5).
12. Enqueue writer (sibling check-in): persist `sessionId` + planPointLabel · route · lat · lng · accuracyM · distanceToPlanM · matchOk · content · photoLocalIds — in scope Dev của pack (không start sibling confirm).
13. Kit: TopBar · Segment · Banner · Toast · Card/ListRow · EmptyChrome — reuse peer · **cấm** invent tên kit lệch.
14. App chỉ `{BffPrefix}` · Bearer Keychain / Encrypted · **cấm** `:5101` · ERP.*.
15. Permissions: `patrol.sessions.update` · incident `incident.incidents.create` · **không** invent BFF permission mới.
16. Step 4b **N/A** · **cấm** invent GET queue / typed CRUD / Export.
17. Dev/QA (role sau): build + Maestro — **cấm** ở PO.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/luu-tru.md` | list · local queue · BY-URL `/luu-tru` |
| DEM | Design sau: `specs/luu-tru/ui/prototype/{ios,android}/index.html` | zones `DES-MOB-PAT-OFFLINE*` |
| STR | `docs/mobile-strings.json` `offline.*` | VN SSOT |
| MAP | `docs/html-to-native-map.md` | Segment / Banner / Toast / ListRow / TopBar |
| DI | — | **no Excel** |
| DA-01 | `specs/_data-analy/luu-tru-control-hint.md` | § Delta · controlHint · contentHash |
| DA-02 | `specs/_data-analy/luu-tru-real-data.md` | samples · anti-patterns |
| DA-03 | `specs/_data-analy/luu-tru-bff-endpoints.md` | check-ins + offline-batch |
| DA-04 | `specs/_data-analy/luu-tru-action-tree.md` | owner me · reuse home |
| PEER | `patrol-offline` / `web-rmms-offline` | chrome+API reuse |
| IOS / AND / BFF / BE | abs paths STATUS | native_dual · proxy · WebService Patrol+Integration |

## 5. controlHint (PO chốt — copy analy)

| Field | VN | controlHint | Required | Kit | Notes |
|-------|----|-------------|----------|-----|-------|
| navBack | Trang Chủ | BackButton | * | TopBar leading | pop home/me |
| title | Dữ liệu lưu trữ | NavTitle | * | TopBar | `offline.title` |
| syncBtn | Đồng bộ | TextButton | * | TopBar trailing | replay · disable syncing/guest |
| syncingLbl | Đang đồng bộ… | Text | | TopBar trailing | busy |
| segCheckIn | Điểm tuần mất sóng | Segment | * | Segment 0 | filter checkIn |
| segIncident | Sự cố mất sóng | Segment | * | Segment 1 | filter incident · P1 keep |
| offlineBanner | Có mạng / Tín hiệu yếu | Banner | * | Banner | + pending |
| cardTitle | (điểm / sự cố) | Text | * | Card | local |
| cardLocation | (QL · km) | Text | * | Card | MapPin |
| cardContent | (optional) | Text | | Card | |
| cardTime | (timestamp) | Text | * | Card | |
| cardStatus | Chờ gửi | Badge | * | Badge warn | pending |
| emptyTitle | Không có dữ liệu chờ gửi | EmptyChrome | * | Empty | |
| emptyHint | Bản ghi chưa gửi… | Text | | Empty | checkIn only |
| guestGate | Đăng nhập để đồng bộ… | Empty + CTA | * guest | Empty | → login |
| toastOk | Đã đồng bộ {n} bản ghi | Toast | * | Toast | okCount |
| toastPartial | Đồng bộ {ok} OK · {fail} lỗi | Toast | * | Toast | keep fail |
| toastFail | Đồng bộ thất bại — giữ hàng đợi | Toast | * | Toast | |
| toastOffline | Không có mạng — giữ hàng đợi | Toast | * | Toast | **cấm** clear |
| toastEmpty | Không có bản ghi để đồng bộ | Toast | * | Toast | |
| toastIncOnly | Sự cố chờ gửi… không xóa | Toast | | Toast | P1 |
| items[].sessionId | — | Hidden | * checkIn | local | replay key |
| items[].planPointLabel · route · lat · lng · accuracyM · distanceToPlanM · matchOk | — | Hidden | * checkIn | local | wire body |
| items[].content · photoLocalIds | — | Hidden | | local | optional |
| homeTile / meOffline / patrolQuick | Lưu trữ / Hàng đợi… | HubTile / ListRow / QuickAction | * | Entry | → `luu-tru` |

UNCLEAR field = **none**.

## 6. BFF (PO chốt — **cấm** invent)

| Action | Method | Path | In slug? |
|--------|--------|------|----------|
| Replay check-in | POST | `patrol/sessions/{sessionId}/check-ins` | **yes** — apply DB · **primary** |
| Sync receipt | POST | `integration/sync/offline-batch` | **yes** — optional after OK |
| Incident P2 | POST | `incident/incidents` | **yes** — khi có `incidentBody` |
| Queue list / badge | — | — | **no** — local · **cấm** GET |
| Check-in live / incident form | — | sibling | **no** |
| Export / FilterBar Kind B | — | — | **no** |

Wire body (PascalCase): `PlanPointLabel` · `Route` · `Lat` · `Lng` · `AccuracyM` · `DistanceToPlanM` · `MatchOk` · `Content` · `PhotoLocalIds`.

## 7. Open questions — PO chốt

| ID | Decision |
|----|----------|
| GAP-MOB-LT-NAV-01 | Native route `/luu-tru` · alias `/offline` → cùng surface · dual chrome peer |
| GAP-MOB-LT-DATA-01 | List local · replay check-ins · opt offline-batch receipt |
| GAP-MOB-LT-PEER-01 | **Reuse** peer APIs/chrome/DTO · **cấm** fork · **cấm** overwrite peer analy |
| GAP-MOB-LT-CRUD-01 | **Cấm** typed CRUD · **cấm** invent GET |
| GAP-MOB-LT-EXPORT-01 | Toolbar = Đồng bộ only · **không** Export |
| GAP-LT-APPLY-01 | Sync = replay 2xx-only remove · **không** clear-all sau offline-batch |
| GAP-LT-APPLY-02 | offline-batch = optional receipt · RecordCount = synced |
| GAP-LT-APPLY-03 | Enqueue persist full sessionId+body dual |
| GAP-LT-INC-P2 | Incident: có `incidentBody` → POST · thiếu body = skip keep (P1) · **cấm** clear-all |
| Queue GET / Step 4b / ERP.* / mfeStdUrl | **Confirm cấm** |
| packKind | **Confirm `list`** |

UNCLEAR = **none** — không AskQuestion (autoApprove).

## 8. Screens (REQUIRED)

| Surface | Demo / zones | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|--------------|---------|----------|------------------------------|------------|
| List Dữ liệu lưu trữ | `DES-MOB-PAT-OFFLINE` · SEG · BANNER · CARD · empty · NAV sync · route `/luu-tru` | **List** | none | Appear local · segment filter · **replay** POST check-ins · optional receipt · toast · guest gate | `/agent-dev-ios` + `/agent-dev-android` |

**Không** trên pack: check-in live · incident form · conflict UI · invent queue API · Kind B FilterBar · Export.

### Action-tree (1 action = 1 feature)

```
home ──► luu-tru          (tile Lưu trữ · shared_action)
toi/me ──► luu-tru        (Hàng đợi mất sóng · owner · badge)
patrol quick ──► luu-tru  (Lưu trữ · reuse route)
check-in writer ──► enqueue → luu-tru store (sessionId+body)
```

## 9. Device AC (REQUIRED)

| ID | Behavior | AC |
|----|----------|-----|
| AC-D-01 | Offline | Mở local · Sync không mạng → toast · **giữ** queue · **cấm** clear · **cấm** native alert |
| AC-D-02 | GPS | **N/A** list (lat/lng từ enqueue · **cấm** geolocation mới lúc sync) |
| AC-D-03 | Leave dirty | **N/A** |
| AC-D-04 | Native alert | **Cấm** UIAlert / AlertDialog / window.alert |
| AC-D-05 | Keyboard | **N/A** |
| AC-D-06 | Safe area | Nav + segment + cards không đè inset |
| AC-D-07 | Biometric | **N/A** |
| AC-D-08 | Signal | Banner online/weak SSOT + pending |
| AC-D-09 | Token | Bearer Keychain/Encrypted · chỉ `{BffPrefix}` |
| AC-D-10 | Tab/swipe | Shell tab không đổi · segment 0↔1 · swipe-back / predictive back |
| AC-D-11 | Camera/push | **N/A** |
| AC-T-01 | Type | Segment/label **13** (`GAP-TYP-01`) |
| AC-F-01 | Appear | Load local pending · EmptyChrome khi 0 · **không** GET queue |
| AC-F-02 | Sync OK | Per-item POST check-ins 2xx → remove · toast N · optional receipt · **không** re-seed |
| AC-F-03 | Sync fail / partial | Toast · **giữ** fail · **cấm** clear-all |
| AC-F-04 | Incident tab | Filter · P2 POST khi có body · thiếu body keep · **cấm** clear-all |
| AC-F-05 | Payload | Missing sessionId/body → **không** silent-drop success · keep/toast |
| AC-F-06 | Dual parity | iOS+Android cùng behavior + zones |
| AC-F-07 | Watermark | **Cấm** Gói N / gen realapp / device label |
| AC-F-08 | Guest | Empty+CTA · sync disabled |
| AC-F-09 | Entry | Home / Me / patrol quick → `/luu-tru` · badge local |

## 10. Leave / alert

| Case | UI |
|------|-----|
| Dirty leave | N/A |
| Sync fail / offline | `LinmToast` · giữ queue |
| Sync success | Toast **Đã đồng bộ N bản ghi** (N=apply OK) |
| Back | pop |

## 11. Out of scope

- Invent GET queue / new BE endpoint / ERP.* / typed CRUD
- Export / Kind B FilterBar
- Conflict UI · per-item delete UI (P2)
- Check-in live / incident form screens
- Overwrite peer `patrol-offline` / `web-rmms-offline` analy
- `mfeStdUrl` · yarn start:std · e2e ở PO
- PrivacyInfo / store submit (`/review-app-submit`)

## 12. KPI

Mất sóng không mất nhật ký: queue local + replay apply thật vào PatrolCheckIns (và Incidents khi có body) khi sóng về. DoD = N toast = số POST 2xx — **không** clear mù sau stub offline-batch.

## 13. Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `luu-tru` / **`list`** |
| phase_from / phase_to | po **confirmed** → design pending |
| STATUS | `specs/luu-tru/STATUS.md` |
| compact | `handoff/po-compact.md` |
| controlHint / UNCLEAR | §5 · none |
| Screens | List `/luu-tru` · zones `DES-MOB-PAT-OFFLINE*` · dual prototype **new** |
| Delta note | Design vẽ dual chrome peer OfflineQueue · annotate sync = replay · **không** vẽ GET queue / Export |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| Next slash | `/agent-design-mobile` |
| Chain this turn | **không** (roleOnly=po) |
| autoApprove | ON khi Design tới lượt |
| e2eQa | queued QA · **cấm** e2e PO |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:54:12.000Z |
| versionGate | rechecked |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| realDataHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| analyContentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
