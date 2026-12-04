# HTML → Native map — luu-tru (new_page · OfflineQueue `/luu-tru`)

**Feature:** `luu-tru` · `#sc-luu-tru` · `DES-MOB-PAT-OFFLINE`  
**Sources:** `ui/prototype/{ios,android}/index.html` · `_data-analy` § Delta · hash skip  
**changeScope:** `new_page` · peer chrome reuse (`patrol-offline`)  
**Route:** `/luu-tru` · alias `/offline`

## Screen zones

| Demo selector | Zone | Kit iOS | Kit Android | Notes |
|---------------|------|---------|-------------|-------|
| `.nav-bar` / `.top-bar` | Nav chrome | `LinmTopBar` text leading + trailing | same | back «Trang Chủ» · title · «Đồng bộ» |
| `.nav-btn` leading | Back | text + `chevron.left` | text + `ArrowBack` | `nav-back` |
| `.nav-title` | Title | TopBar center | TopAppBar | `offline.title` |
| `#btn-sync` | Sync CTA | text trailing | text | **replay** · không clear-all · disable guest/syncing |
| `.seg` | Segment 2 | `LinmSegment` | `LinmSegment` | idx 0 check-in · 1 incident |
| `.offline-banner` | Weak signal | `LinmBanner` `.warning` | same | `#i-wifi-off` · ẩn empty |
| `.rich-card` | Card | custom / `LinmListRow` pattern | same | display |
| `#offline-empty` | EmptyChrome | dashed + `offline.empty.*` | same motif + hint | **cấm** title-only |
| `#guest-gate` | Guest | Empty + CTA | same | → login |
| `.rc-thumb` | Thumb 56 | RoundedRect | same | |
| `.rc-title` / `.rc-line` / `.rc-status.warn` | Body + status | Text + strip | same | «Chờ gửi» ngắn |
| `.toast` | Feedback | `LinmToast` | `LinmToast` | N = apply OK · **cấm** alert |
| `[data-payload]` annotate | Hidden | local store | dual | sessionId + CreatePatrolCheckInRequest · incidentBody |

## Sync bind (Design lock)

| Demo action | Native | API |
|-------------|--------|-----|
| `#btn-sync` tap | replay pending `kind=checkIn` + `kind=incident` (body) | `POST patrol/sessions/{sessionId}/check-ins` · `POST incident/incidents` |
| mất sóng về / cold start / login | `observeOnline` → `syncPending` | cùng endpoints · toast N>0 · mutex |
| after OK count>0 | optional receipt | `POST integration/sync/offline-batch` · RecordCount = synced |
| item remove | only HTTP 2xx | **cấm** clear fail / clear-all |

## Entry wiring (reuse — cấm reimplement hub)

| Entry | Native route | Kit |
|-------|--------------|-----|
| Home tile Lưu trữ | push `/luu-tru` | `LinmHomeTile` |
| Me row Hàng đợi mất sóng | same · badge local | `LinmListRow` |
| Patrol quick Lưu trữ | same | QuickAction |

## kit_missing_confirm

| Gap | Decision |
|-----|----------|
| TopBar text slots | **reuse** peer implement_kit |
| Rich card | custom OK · **cấm** invent `LinmRichCard` |
| Hidden payload | store layer · **không** new UI control |
| FilterBar / Export | **N/A** · packKind list phone |

## Version meta

skillId=agent-design-mobile · skillVersion=2026.11.18.1 · generatedAt=2026-11-19T12:05:00.000Z · contentHash=sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 · feature=luu-tru · hashSkip=yes
