# HTML → native map — cham-cong-day

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#sc-attendance-day` · packKind=`list`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title dual **Chi tiết ngày công** · leading back |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cham-cong` · iOS text «Chấm công» + chevron · Android icon-only |
| `.hero-day` dayTitle | Display Text bold | iOS **28** · Android **24** · nav `dayTitle` |
| `.badge` Đủ công / Nghỉ / Đã chấm | `LinmBadge` | derived aggregate · ok / idle / warn |
| `.card-group` `.row` Khoảng giờ | `LinmListRow` | label **13** / value **≥16** · min/max `CheckInAt` |
| `.row` Tuyến · ca | `LinmListRow` | first log `Route` · empty → «—» · **cấm** invent |
| `.row` Số lần chấm | `LinmListRow` | `{n} lần chấm` |
| `.section-label` Các lần chấm | `LinmSectionLabel` | hidden khi count=0 |
| `.row` log time + sub | `LinmListRow` | title HH:mm · sub `{Route} · {Status} · {InZone VN}` · onTap **push** `/cham-cong/log/:id` + live `Id` · **cấm** fake UUID |
| `.badge` log InZone optional | `LinmBadge` | Trong vùng / Ngoài vùng |
| empty day | `LinmEmptyChrome` | «Không có lần chấm trong ngày» · badge Nghỉ |
| toast | `LinmToast` | GET fail → empty + toast · **cấm** demoDays · **cấm** `window.alert` |
| `.tab` / DES-MOB-TABBAR | `LinmTabBar` | shell · selected **Tuần đường** · label **13** · **cấm** invent |

**Bind (real-data §B):**

| Line | Rule |
|------|------|
| dayHero | nav `dayTitle` hoặc format `E dd/MM` từ `dayKey` |
| badge | 0 → Nghỉ · 1 → Đã chấm · ≥2 → Đủ công · any outZone → warn optional |
| range | 0 → «—» · 1 → `HH:mm` · ≥2 → `{min} – {max}` local |
| route | first log `Route` · empty → «—» |
| count | `{n} lần chấm` · 0 → hide section / show empty |
| log row | sort `CheckInAt` asc · sub = `{Route} · {Status} · {InZone VN}` |
| inZone | `true` → «Trong vùng» · `false` → «Ngoài vùng» |
| nav key | `dayKey` · `dayTitle` |
| tap log | **push** `cham-cong-log` + live Guid `Id` · **cấm** toast-only · **cấm** supervise-detail |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** raw `NavigationBar` / M3 bar / `TabView` · WebView HTML · `mfeStdUrl` · invent attendance-day path · bottom-sheet chrome · embed map · POST/PUT/DELETE · ERP.* · Excel.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T02:20:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:cham-cong-day-control-20261120 |
| taskId | `task_accef34f` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
