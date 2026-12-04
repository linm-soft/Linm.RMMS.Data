# HTML → native map — dot-tuan

| HTML / DES | Zone | Kit iOS | Kit Android | Notes |
|------------|------|---------|-------------|-------|
| `.nav-title` / shell · DES-MOB-DT-HUB | pageTitle | shell NavTitle | same | Kết ca · Back → tuan-duong |
| `#loading` · DES-MOB-DT-LOADING | loading | Status Text | same | Đang tải… |
| `#error` · DES-MOB-DT-ERROR | error | `LinmBanner` | same | danger · + toast |
| `#empty` · DES-MOB-DT-EMPTY | emptyTitle/Hint | `LinmEmptyState` | same | Chưa có ca… · hint mở ca |
| `#session-card` · DES-MOB-DT-CARD · `card.*` | Session | Card + Chip | same | live DTO · empty=`—` |
| `#card-code` | card.code | Text | same | session.code |
| `#card-status` | card.status | `LinmChip` | same | isPaused → Tạm dừng |
| `#card-route` | card.route | Text RO | same | trống → `—` |
| `#card-chainage` | card.chainage | Text RO | same | ẩn nếu trống |
| `#btn-close` · `btnClose` | Primary | `LinmPrimaryButton` | same | → `tuan-duong-ket-ca` · **cấm** PUT hub |
| `#btn-petitions` · `btnPetitions` | Ghost | SecondaryButton | same | → `kien-nghi` |
| `#btn-inspect` · `btnInspect` | Ghost | SecondaryButton | same | → `tuan-kiem` |
| `.toast` · `toast.loadFail` | Feedback | `LinmToast` | same | Không tải ca · **cấm** alert |
| `.tab` · DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | same | shell · shared_kit |

**Cấm** raw `TabView` / M3 `NavigationBar` · WebView HTML · demo mapper fallback · FilterBar · ERP.* · mfeStdUrl · invent DotTuan* · mock session card.

See also: peer `tuan-duong/ui/html-to-native-map.md` (cite only) · web `WaveDHubPage` zone `D-00`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T10:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
