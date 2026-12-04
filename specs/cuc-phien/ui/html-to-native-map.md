# HTML → native map — cuc-phien

Feature deltas (`#sc-cuc-phien` · `data-testid=cuc-inspect`):

| Demo | Kit dual | Notes |
|------|----------|-------|
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title **Tuần kiểm** · leading back · no trailing |
| `.nav-btn` / `.icon-btn` back `#i-chevron-left` | `LinmTopBar` leading | pop `cuc-van-hanh` |
| `.query-strip` · `.q-label` / `.q-value` | Text strip | zone · from · to · label **13** / value **≥16** · **cấm** `LinErpListFilterBar` |
| `.list` / `.card-group` | `LinmList` | GET `patrol/sessions` |
| `.row` · `.row-title` | `LinmListRow` title | `code \|\| route` · ≥16 · **cấm** invent status chip |
| `.row-sub` / `.row-meta` | `LinmListRow` subtitle | `route · plannedDate` · **13** |
| `.empty` | `EmptyChrome` / `LinmEmptyChrome` | LOOKUP `route.empty` |
| `.error` · `.btn-retry` | Text + `LinmSecondaryButton` | LOOKUP `loadError` / `retry` |
| loading chrome | Progress | `aria-busy` |

**Card / row bind (real-data §B):**

| Line | Rule |
|------|------|
| title | prefer `code` · fallback `route` |
| meta | `"{route} · {plannedDate}"` · thiếu plannedDate → `route` only |
| status / coverage | **OUT** · web không render · **cấm** invent chip |
| write | — · read-only |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Cấm:** Kind B DES-GRID · FAB · export · raw `List` product chrome · M3 `NavigationBar` · WebView HTML · `mfeStdUrl` · invent path ≠ `patrol/sessions` · ship `demoItems` SSOT.
