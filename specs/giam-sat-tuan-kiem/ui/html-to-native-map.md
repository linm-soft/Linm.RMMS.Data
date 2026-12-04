# HTML → native map — giam-sat-tuan-kiem

Cite SSOT `docs/html-to-native-map.md` · DES-MOB-SUP. Feature deltas (list `SUP-01` / `#sc-giam-sat-tuan-kiem` · BY-URL `/giam-sat/tuan-kiem`):

| Demo / web / prototype | Kit dual | Notes |
|------------------------|----------|-------|
| `#sc-giam-sat-tuan-kiem` `data-des-id=DES-MOB-SUP` | screen owner | `data-zone=SUP-01` · `data-patrol-type=Tuần kiểm` · `data-filter-scope=supervise-inspect` · `data-route=/giam-sat/tuan-kiem` |
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title «Giám sát tuần kiểm» · `supervise.title.inspect` · back · Lọc |
| `#navFilter` | TopBar trailing | open `DES-MOB-SUP-FILTER` |
| `.seg` `#segList` / `#segMap` | `LinmSegment` | idx 0 owner · idx 1 push ban-do |
| `.filter-chip` | Chip | applied text · scope inspect session |
| `.summary` cols | SummaryCell ×3 | Khu · VP · Phòng · expand groups |
| `.group-row` | ListRow toggle | query `group=` |
| `.rich-card` | `LinmRichCheckinCard` | §B bind inspect · tap → detail |
| `.rc-thumb` | Thumb RO | PhotoLocalIds · **cấm** upload |
| `#loadMore` | Ghost button | HasMore append |
| `#filterSheet` / `#filter-sheet` | Modal / bottom sheet | search·route·from/to · Apply/Today/Clear · **≠** root `supervise` / `supervise-road` |
| `.field-input` sheet | kit TextField / DateField | **cấm** raw M3 BasicTextField |
| `#state-empty` / `#state-error` / `#state-guest` | Empty / Error | **cấm** fake cards |
| `.toast` / `.nav-cue` | Toast / Snackbar | loadFail · nav cue only · **cấm** toast giả filter/map |
| `patrolType` lock | Hidden query | always `Tuần kiểm` · **cấm** omit / UI đổi |
| export / FilterBar Excel | — | **none** · **cấm** invent |
| map embed / camera CTA | — | **OUT** · sibling ban-do only |
| attendance-logs / root empty type / hub `tuan-kiem` / journal slug | — | **OUT** · ≠ primary · ≠ gộp |

**kit_missing_confirm:** `implement_kit` — TopBar · Segment · RichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual.

**Bind:** GET `patrol/check-ins?patrolType=Tuần kiểm` · Bearer Mobile.Bff · filterScope `supervise-inspect` · **cấm** invent resource · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** POST trên slug.

**Cấm:** WebView HTML-as-app · demoItems SSOT · embed map · export toolbar · primary attendance-logs · omit patrolType · reuse root/`supervise-road` filter session.

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 feature=giam-sat-tuan-kiem -->
