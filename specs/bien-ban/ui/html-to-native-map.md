# HTML → native map — bien-ban

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (`#BB-01` / `#BB-07`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav` / `.top` · LargeTitle | `LinmLargeTitle` / `LinmTopBar` | title **Đề nghị biên bản** · back → home/Field |
| `.search` / `#search` | search field | placeholder «Tìm mã, tuyến, nội dung…» · debounce 300 → GET `search` |
| `.kindPills` `#BB-07` | Button chip ×2 | «Từ tuần đường» / «Từ tuần kiểm» · **≠** filter chips |
| `.listCard` / `.row` | `LinmListCard` | pressable · → `/bien-ban/:id` |
| `.chip` status | status badge | PETITION_STATUS · fallback «Chưa phân loại» |
| `.meta` kind/route/km | caption | kind label · route · `kmText` |
| `.content` body | body text | truncate 120 |
| `#listLoading` / `#listError` / `#listEmpty` | Loading / banner+toast / EmptyChrome | §E copy · **cấm** mock |
| `#guestGate` / `#guestLogin` | Empty + primary | !auth → login |
| toast | `LinmToast` | error · **cấm** `window.alert` |

**Card bind (real-data §B):**

| Line | Rule |
|------|------|
| code | DTO `code` · title |
| status | statusOpt lookup · RO chip |
| kind | kindOpt · prefer `hanh-lang` → Hành lang |
| route | DTO `route` |
| km | `kmText` / chainageSpanText · empty `—` |
| content | DTO `content` · truncate 120 |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` = **implement_kit**.

**Cấm:** raw List product chrome · M3 tím · WebView HTML · `mfeStdUrl` · invent `api/v1/bien-ban` · export · status/route filter chips P1 · FAB · ERP.*.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| generatedAt | 2026-11-20T02:30:00.000Z |
| versionGate | ok |
| taskId | task_0e84aa3f |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
