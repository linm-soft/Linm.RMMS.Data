# HTML → native map — phat-hien

| HTML / DES | Zone | Kit iOS | Kit Android | Notes |
|------------|------|---------|-------------|-------|
| `.large-title` · DES-MOB-PH-HUB · `pageTitle` | Title | `LinmLargeTitle` | topAppBar title | «Phiếu phát hiện» · LOOKUP `phatHien.hub.title` |
| `#state-loading` · DES-MOB-PH-LOADING · `loading` | Loading | indicator | CircularProgress | «Đang tải…» · while GET |
| `#state-empty` · DES-MOB-PH-EMPTY · `emptyTitle`+`emptyHint` | Empty | empty state | empty | «Chưa có đợt» + hint |
| `#btnToInspect` · `btnToInspect` | CTA | `LinmPrimaryButton` | same | → `/tuan-kiem` · empty/error keep |
| `#state-error` · DES-MOB-PH-ERROR · `errorText` | Error | inline + `LinmToast` | same | API message · **cấm** fake |
| `#state-guest` · DES-MOB-PH-GUEST · `guestLogin` | Guest | empty + primary | same | → login |
| `resolve.sessionId` · DES-MOB-PH-RESOLVE | Nav | router replace | same | first inspect · forward `?status=` |
| `.tab` · DES-MOB-TABBAR | Tab 5 | `LinmTabBar` | same | shell · shared_kit |

**Cấm** raw `TabView` / M3 bare bar · WebView HTML · demo mapper · FilterBar · export · FIND list/form · multi-pick · invent phat-hien API · ERP.* · mfeStdUrl · hardcode sessionId.

See also: peer `tuan-kiem/ui/html-to-native-map.md` (cite) · web `FindingEntryPage` zone `TK-02`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T01:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-des-hub-20261120a |
| analyHash | sha256:phat-hien-ctrl-hub-20261120a |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
