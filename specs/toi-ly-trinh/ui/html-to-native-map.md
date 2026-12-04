# HTML → native map — toi-ly-trinh

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `ME-CHAINAGE` / DES-MOB-CHAINAGE):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `.root` section / pageTitle | `LinmLargeTitle` / `LinmTopBar` | «Lý trình của tôi» + back → `toi` |
| `.card` + `.title` current | `LinmCard` + section header | «Lý trình hiện tại» |
| `.line` `data-field=segment` | Text / list body | `spanLine` format · **GAP-F-TLT-01** |
| `#noSpan` empty | Text empty / EmptyChrome caption | «Chưa có tuyến và lý trình.» |
| `.card` + `.title` history | `LinmCard` + section header | «Lịch sử xác nhận» |
| `.meta` confirmation.when | secondary Text | `vi-VN` datetime |
| `.meta` confirmation.meta | caption Text | span **hoặc** manager copy |
| `#noHistory` empty | Text empty | «Chưa có lần xác nhận.» |
| `.btn` `data-field=chainage.update` | `LinmPrimaryButton` | nav sibling · **không** POST |
| toast fail | `LinmToast` | «Không tải được lý trình.» · **cấm** raw alert |
| filter / search / export | — | **none** · web không · **cấm** invent |
| `.tabbar` | — | **không** trên slug push |
| fromKm/toKm edit · map/GPS | — | **OUT** |

**kit_missing_confirm:** `implement_kit` — `LinmLargeTitle`/`LinmTopBar` · `LinmCard` · `LinmPrimaryButton` · `LinmToast` · EmptyChrome dual.

**Bind:** GET `auth/profile` enrich `segments` + `confirmations` · Bearer · **cấm** invent `ly-trinh` · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** POST route-confirm trên slug.

**Cấm:** WebView HTML-as-app · mock segments SSOT · gộp shell `toi` / sibling `xac-nhan-tuyen`.
