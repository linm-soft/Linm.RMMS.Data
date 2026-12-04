# HTML → native map — giam-sat

Cite SSOT `docs/html-to-native-map.md` · DES-MOB-SUP. Feature deltas (list `SUP-01` / `#sc-giam-sat`):

| Demo / web / prototype | Kit dual | Notes |
|------------------------|----------|-------|
| `#sc-giam-sat` `data-des-id=DES-MOB-SUP` | screen owner | `data-zone=SUP-01` · BY-URL `/giam-sat` |
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title «Giám sát tuần đường» · back · Lọc |
| `#navFilter` | TopBar trailing | open `DES-MOB-SUP-FILTER` |
| `.seg` `#segList` / `#segMap` | `LinmSegment` | idx 0 owner · idx 1 push ban-do |
| `.filter-chip` | Chip | applied text |
| `.summary` cols | SummaryCell ×3 | Khu · VP · Phòng · expand groups |
| `.group-row` | ListRow toggle | query `group=` |
| `.rich-card` | `LinmRichCheckinCard` | §B bind · tap → detail |
| `.rc-thumb` | Thumb RO | PhotoLocalIds · **cấm** upload |
| `#loadMore` | Ghost button | HasMore append |
| `#filter-sheet` | Modal / bottom sheet | search·route·from/to · Apply/Today/Clear |
| `.field-input` sheet | kit TextField / DateField | **cấm** raw M3 BasicTextField |
| `#state-empty` / `#state-error` / `#state-guest` | Empty / Error | **cấm** fake cards |
| `.toast` / `.nav-cue` | Toast / Snackbar | loadFail · nav cue only · **cấm** toast giả filter/map |
| export / FilterBar Excel | — | **none** · **cấm** invent |
| map embed / camera CTA | — | **OUT** · sibling ban-do only |
| attendance-logs / `#sc-supervise` legacy | — | **OUT** · ≠ primary |

**kit_missing_confirm:** `implement_kit` — TopBar · Segment · RichCheckinCard · SummaryCell · filter sheet · Empty/Error · load-more · Toast dual.

**Bind:** GET `patrol/check-ins` · Bearer Mobile.Bff · **cấm** invent `giam-sat` resource · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** POST trên slug.

**Cấm:** WebView HTML-as-app · demoItems SSOT · embed map · export toolbar · primary attendance-logs.

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 feature=giam-sat -->
