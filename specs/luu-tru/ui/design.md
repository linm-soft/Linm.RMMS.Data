# Design — luu-tru (mobile list · OfflineQueue `/luu-tru`)

| Field | Value |
|-------|-------|
| feature | `luu-tru` |
| title | [Design] [Mobile] Lưu trữ · Dữ liệu lưu trữ |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_5d78d0e0`) |
| changeScope | `new_page` · native greenfield slug |
| packKind | **`list`** (phone list · segment local · **không** Kind B FilterBar/Export) |
| stack | `native_dual` |
| peer | `patrol-offline` / `web-rmms-offline` — **reuse** chrome+API · **cấm** fork DTO |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/ios/index.html#sc-luu-tru` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/luu-tru/ui/prototype/android/index.html#sc-luu-tru` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| prior | PO `confirmed` · `po-compact.md` · data_analy contentHash `sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** `yarn start:std` / e2e / build ở role này |
| hashSkip | **yes** · **cấm** re-scan demo (`GAP-DES-DEMO-RESCAN-01`) |
| updatedAt | `2026-11-19T12:05:00.000Z` |
| taskId | `task_5d78d0e0` |

## 0. Context & Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/luu-tru.md` | list · local queue · BY-URL `/luu-tru` |
| DEM | `specs/luu-tru/ui/prototype/{ios,android}/index.html` `#sc-luu-tru` | zones `DES-MOB-PAT-OFFLINE*` |
| MAP | `ui/html-to-native-map.md` | Segment · Banner · Toast · rich-card · TopBar |
| STR | `docs/mobile-strings.json` keys `offline.*` | VN SSOT |
| DA | `_data-analy/luu-tru-control-hint.md` · `luu-tru-real-data.md` | § Delta · samples |
| PO | `po/requirement.md` · `handoff/po-compact.md` | confirmed |
| PEER | `patrol-offline` dual chrome | **reuse** kit · **cấm** overwrite peer |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app · **cấm** re-scan demo (hash skip).

## § Delta Design (`new_page` · peer chrome)

| Aspect | Current | New (DoD) |
|--------|---------|-----------|
| changeScope | slug draft | `new_page` · native route `/luu-tru` · alias `/offline` → same surface |
| Layout zones | peer `#sc-patrol-offline` | Same DES zones dual · `#sc-luu-tru` owner review |
| List data | — | Local store only · **cấm** GET queue |
| Tap **Đồng bộ** | — | Replay `checkIn` → `POST …/check-ins` · `incident`+body → `POST incident/incidents` · remove **chỉ** 2xx |
| Auto reconnect | — | `isOnline` false→true + cold start + login → `syncPending` · mutex · toast N>0 |
| offline-batch | — | Optional receipt **sau** OK · RecordCount = apply 2xx |
| Toolbar | — | **Đồng bộ** only · **không** Export |
| Guest | — | Empty+CTA · disable sync |

## 1. Pattern

| | |
|--|--|
| Surface | Push list · nav + segment 2 + banner + rich cards · **không** Modal/Sheet |
| FormMode | none |
| Action this slug | Appear local · segment filter · **replay sync** · toast |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| Frame | iOS 390×844 · Android 412×915 · safe area |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-PAT-OFFLINE` `#sc-luu-tru` | Dữ liệu lưu trữ | Nav · segment · banner · cards | Đồng bộ = **replay** |
| `DES-MOB-PAT-OFFLINE-NAV` | Nav | back text · title · sync text | pop / replay |
| `DES-MOB-PAT-OFFLINE-SEG` | Segment 2 | check-in idx **0** · incident idx **1** | filter local |
| `DES-MOB-PAT-OFFLINE-BANNER` | Banner yếu sóng | wifi-off + copy | ẩn khi empty tab |
| `DES-MOB-PAT-OFFLINE-CARD` | Rich card | thumb 56 · title · mappin · content · time · status | display only |
| empty / guestGate | EmptyChrome | dashed + title + hint · CTA guest | — |

### IA lock

```
Tab 5 shell (không đổi)
  Home tile «Lưu trữ» · Me «Hàng đợi mất sóng» · Patrol quick «Lưu trữ»
    → push /luu-tru (#sc-luu-tru · DES-MOB-PAT-OFFLINE)
#sc-luu-tru
  → Back «Trang Chủ» = pop
  → «Đồng bộ» = replay checkIn → POST …/check-ins · incident+body → POST incident/incidents
       · optional offline-batch receipt
  → Mất sóng về = auto cùng replay (không đợi tap)
  → Segment 0 = check-in pending · 1 = incident pending
  → không child form / sheet / conflict UI
```

**Cấm** invent tab · GET queue API · «Có mạng» boolean · watermark · native alert · clear-all · Export.

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| navBack | Trang Chủ | BackButton | * | `LinmTopBar` text leading | pop |
| title | Dữ liệu lưu trữ | NavTitle | * | TopBar title | `offline.title` |
| syncBtn | Đồng bộ | TextButton | * | TopBar text trailing | **replay** · `#btn-sync` |
| syncingLbl | Đang đồng bộ… | Text | | TopBar trailing | busy |
| segCheckIn | Điểm tuần mất sóng | Segment | * | `LinmSegment` idx **0** | filter `checkIn` |
| segIncident | Sự cố mất sóng | Segment | * | `LinmSegment` idx **1** | filter `incident` · P1 keep |
| offlineBanner | Tín hiệu yếu — … | Banner warn | * | `LinmBanner` | ẩn empty |
| cardTitle | Điểm tuần · Km … | Text | * | rich card | local |
| cardLocation | QL.1 · … | Text | * | + `#i-mappin` | |
| cardContent | Nội dung: … | Text | | caption | optional |
| cardTime | timestamp | Text | * | caption2 | |
| cardStatus | Chờ gửi | Badge warn | * | status strip | ngắn |
| emptyTitle / emptyHint | Không có dữ liệu… | EmptyChrome | * | Empty | checkIn empty |
| guestGate | Đăng nhập để đồng bộ… | Empty + CTA | * guest | Empty | → login |
| sessionId + wire body | — | Hidden | * checkIn | local store | replay key |
| incidentBody | — | Hidden | P2 | local | POST incidents |
| toastOk / Partial / Fail / Offline / Empty / IncOnly | (SSOT) | Toast | * | `LinmToast` | **cấm** alert |

### Demo rows SSOT (segment 0 · real-data sample)

| # | title | location | extra | time | status |
|---|-------|----------|-------|------|--------|
| 1 | Điểm tuần · Km 12+300 | QL.1 · Km 12+300 | Nội dung: … | 2026-11-19 09:15:00 | **Chờ gửi** |
| 2 | Điểm tuần · Km 12+450 | QL.1 · Km 12+450 | — | 2026-11-19 09:22:10 | **Chờ gửi** |

Segment 1 demo = **empty** → toast / EmptyChrome incident.

## 4. SF ↔ Material

| Demo `#i-*` | Ý nghĩa | iOS | Android |
|-------------|---------|-----|---------|
| `#i-chevron-left` | Back | SF `chevron.left` | Material `arrow_back` |
| `#i-wifi-off` | Banner | SF `wifi.slash` | `WifiOff` |
| `#i-mappin` | Location | SF `mappin` | `Place` |
| `#i-sync` | Entry Home | SF `arrow.triangle.2.circlepath` | `Sync` |

## 5. Brand tokens

| Token | Hex | Dùng |
|-------|-----|------|
| primary | `#0C84C0` | nav · thumb |
| warn | `#FCB43C` | status · banner |
| surface iOS | `#F2F2F7` | nền |
| surface Android | `#FFFBFE` | nền |
| card | `#FFFFFF` | rich card |
| muted | `#8E8E93` | secondary |

**Cấm** Ministry skin · M3 tím nav.

## 6. Behaviors

| Case | UI |
|------|-----|
| Entry Home / Me / patrol quick | push `/luu-tru` |
| Appear | load local pending · EmptyChrome khi 0 · **không** GET queue |
| Segment 0 | pending checkIn cards + banner |
| Segment 1 empty | EmptyChrome · toast incidentEmpty · **không** fake count |
| Tap Đồng bộ · online | replay checkIn + incident(body) · remove 2xx · keep fail · toast N · optional receipt |
| Tap Đồng bộ · offline | toastOffline · **giữ** queue |
| Reconnect / cold start / login | auto `syncPending` · toast chỉ N>0 · mutex |
| Partial fail | giữ lỗi · toastPartial |
| Guest | guestGate · disable sync |
| Back | pop |
| Post-sync | **cấm** re-seed demo |

## 7. BFF (Design lock — cấm invent)

App `{BffBase}/mobile-bff/api/v1`:

| Method | Path | Role |
|--------|------|------|
| POST | `patrol/sessions/{sessionId}/check-ins` | **primary apply** |
| POST | `incident/incidents` | P2 when `incidentBody` |
| POST | `integration/sync/offline-batch` | **optional receipt** after OK |

**Cấm** `GET …/queue` · typed CRUD · Step 4b · ERP.*.

## 8. Cấm

- WebView HTML · `mfeStdUrl` · `yarn start:std` · e2e/build ở Design
- Clear queue sau offline-batch không verify 2xx
- Gộp check-in live / incident form · conflict UI
- `UIAlert` / `AlertDialog` / `window.alert`
- Export toolbar · Kind B FilterBar
- Overwrite peer `patrol-offline-*` analy
- Re-scan demo HTML / crawl DemoRoot (hash skip)

## 9. Handoff → SA

| Field | Value |
|-------|-------|
| Next slash | `/agent-sa-mobile` |
| BFF | replay POST check-ins + incident + optional offline-batch · Step 4b **N/A** |
| Open Q | none (incident P2: có body → POST · thiếu = keep) |
| Chain | roleOnly=design · **không** chain SA turn này (**GAP-PKT-ROLE-01**) |
| e2eQa | ON khi `/agent-qa*` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T12:05:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| analyHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
