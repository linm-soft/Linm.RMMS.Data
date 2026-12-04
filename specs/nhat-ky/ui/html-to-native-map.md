# HTML → native map — nhat-ky

| HTML / DES | Zone | Kit iOS | Kit Android | Notes |
|------------|------|---------|-------------|-------|
| `.large-title` / `.top-title` · DES-MOB-NK-HUB | Title | `LinmLargeTitle` | `LinmTopBar` title | Sổ nhật ký |
| `#state-loading` · DES-MOB-NK-LOADING | Loading | ActivityIndicator | CircularProgress | «Đang tải…» |
| `#state-empty` · DES-MOB-NK-EMPTY | Empty | `LinmEmpty` | same | no road active |
| `#empty-title` | Empty title | strong | same | Chưa có ca |
| `#empty-body` | Empty body | Caption | same | Mở ca tuần đường… |
| `#btn-back-patrol` | CTA | `LinmPrimaryButton` | same | → `tuan-duong` |
| `#state-error` · DES-MOB-NK-ERROR | Error | banner / `LinmToast` | same | **cấm** fake redirect |
| `#btn-retry` | Retry | `LinmSecondaryButton` | same | optional · re-GET |
| hit redirect | — | Navigation replace | same | → `nhat-ky-session` |

**Cấm** raw `TabView` / M3 `NavigationBar` invent · WebView HTML · demo mapper fallback · FilterBar · journal list/form · ERP.* · mfeStdUrl.

See also: peer `web-rmms-cam-journal` (cite only) · `docs/html-to-native-map.md` (global SSOT).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-control-hint-20261120 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
