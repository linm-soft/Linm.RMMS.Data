# HTML → native map — cong-viec

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#GV-W` / `#WORK-L` / `#filter.sheet`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.content` `GV-W` · LargeTitle | `LinmLargeTitle` / `LinmTopBar` | title **Danh sách công việc** · back → `trang-chu` |
| `.btnFilter` / funnel | Toolbar | «Lọc» → `filter.sheet` |
| `.orgBand` / ManagerFilterBand | org summary band | `page.summary` · group query |
| `.search` / `#mnt-search` | `LinmSearchField` | placeholder «Tìm kiếm công việc…» · debounce 300 → GET `search` |
| `.hubRow` / `#row-mnt-hub` | `LinmListRow` | qlHat «Giao việc xử lý» · deny toast nếu !qlHat |
| `.listCard` / `#WORK-L` | `LinmListCard` | pressable · → `cong-viec-detail` |
| `.listCardActions` / `act.*` | `LinmIconButton` | chat · progress · log · estimate · stopPropagation |
| `.statusBar` | status caption | VN map new/in_progress/done/cancelled |
| `#filter.sheet` | bottom sheet / ModalBottomSheet | route Select · from/to Date · Hôm nay / Áp dụng |
| `#listLoading` / `#listError` / `#listEmpty` | Loading / banner+toast / EmptyChrome | §E copy · **cấm** mock |
| toast offline/error | `LinmToast` | **cấm** `window.alert` |
| `?mode=assign` | in-slug embed | AssignForm · **không** list DoD |

**Card bind (real-data §B):**

| Line | Rule |
|------|------|
| title | `title \|\| code` |
| org | `khu` · `vanPhong` · `phong` · empty `—` |
| assign | teamName / assigneeName · «giao việc cho…» |
| phone | `assigneePhone` · tel link optional |
| route/km | `routeName` · km* |
| incident | incident* when present |
| due | `dueAt` / `createdAt` ICT · remain/overdue |
| status | status VN map · chrome warn/info/ok/gray |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` = **implement_kit**.

**Cấm:** raw List product chrome · M3 tím · WebView HTML · `mfeStdUrl` · invent `api/v1/cong-viec` · export · FAB · ERP.* · overwrite `mnt-list` / `web-rmms-work`.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T04:25:00.000Z |
| versionGate | ok |
| taskId | task_05bc0753 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
