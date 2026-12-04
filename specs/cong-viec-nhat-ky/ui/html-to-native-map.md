# html-to-native-map — cong-viec-nhat-ky (mobile)

**Sources:** dual `#sc-cv-nhat-ky` · DA controlHint · PO · real-data §B · peer cite `mnt-log`  
**Cấm** WebView bọc HTML · invent `api/v1/cong-viec-nhat-ky` / `…/logs` · ERP.* · Primary write · composer · fake timeline · overwrite peer

| Demo | Zone | HTML / token | iOS kit | Android kit | Notes |
|------|------|--------------|---------|-------------|-------|
| DES-MOB-CVNK | Header | `.nav-bar` / `.top-bar` · `.nav-title` | `LinmTopBar` | same | **Nhật ký công việc** |
| DES-MOB-CVNK | Back | `.nav-btn` / `.icon-btn` + `#i-chevron-left` | leading + «Công việc» | icon-btn | → `cong-viec` |
| woHeader | Card | `#wo-header` `.card-group` | `LinmListRow` group | same | title · code · status · route · type |
| woTitle | Text | `#wo-title` | ListRow | same | title\|\|code · ≥16 |
| woCode | Text | `#wo-code` | ListRow | same | |
| woStatus | Badge | `#wo-status-badge` | badge | same | VN map |
| woRouteName | Caption | `#wo-route` | caption 13 | same | optional |
| woWorkType | Caption | `#wo-type` | caption 13 | same | init-data |
| sectionLog | Section | `#section-log` | SectionLabel | same | **Nhật ký xử lý** |
| timeline | Timeline | `#timeline` `.tl-item` | TimelineList / `LinmList` | same | newest-first |
| empty | Empty | `#empty` | EmptyChrome | same | + `#btn-retry` · `#btn-back` |
| roHint | Caption | `#ro-hint` | caption | same | RO hint |
| loading | Indicator | `#loading` | ProgressView | CircularProgress | `?loading=1` |
| Toast Err | Toast | `#toast` | `LinmToast` | same | **cấm** alert |
| Banner missing | Warn | `#banner-missing` | banner | same | `?missing=1` |
| Shell Tab 5 | Chrome | `.tabbar` / `.nav` | `LinmTabBar` | NavigationBar | work active |
| Entry parent | — | act.log (cong-viec) | navigate push | reuse | **không** reimplement |

## CSS token → native

| CSS demo | Native |
|----------|--------|
| `--blue` `#0C84C0` | brand · timeline rail |
| `--surface` `#F2F2F7` | page bg |
| `.row-sub` 13 / `.row-title` 16 | Dynamic Type / M3 |
| `.tl-at` 13 / `.tl-body` 16 | caption / body |
| iOS radius 12 / Android 16–28 | platform OK |
| `.tl-dot` / rail | native timeline chrome |

## JS → native

| Demo JS | Native |
|---------|--------|
| default SSOT header + 6 derive rows | GET `{id}` · `deriveTimelineRows` · ICT |
| `?empty=1` | 0 derive · EmptyChrome |
| `?missing=1` | banner + empty · **không** GET |
| `?fail=1` | toast loadError + empty + retry · **cấm** fake |
| `?loading=1` | loading chrome |
| `goBack` / emptyBack | pop → `cong-viec` |
| `retry` | reload GET |

## BFF bind (Design note · SA chi tiết)

| Zone | Method · Path |
|------|----------------|
| Prefill + timeline | `GET maintenance/work-orders/{id}` · primary · client derive |
| Init status/type (opt) | `GET maintenance/work-orders/init-data` |
| History list API | **không live** · **cấm invent** · HIST-01 |
| Comments / progress write | **OUT** · siblings |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:20:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-design-list-20261120a |
| taskId | `task_39c55563` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
