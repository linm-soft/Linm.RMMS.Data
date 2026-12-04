# HTML → native map — giam-sat-tk-gs-td

Cite SSOT `docs/html-to-native-map.md` · DES-MOB-JRN. Feature deltas (journal `SUP-JRN-01` / `#sc-giam-sat-tk-gs-td` · BY-URL `/giam-sat/tk-gs-td`):

| Demo / web / prototype | Kit dual | Notes |
|------------------------|----------|-------|
| `#sc-giam-sat-tk-gs-td` `data-des-id=DES-MOB-JRN` | screen owner | `data-zone=SUP-JRN-01` · `data-patrol-type=Tuần đường` · `data-filter-scope=supervise-road` · `data-route=/giam-sat/tk-gs-td` · `data-page-size=500` |
| `.nav-bar` / `.top-bar` | `LinmTopBar` | title «Giám sát tuần đường» · `supervise.title.road` · back · Lọc |
| `#navFilter` | TopBar trailing | open `DES-MOB-JRN-FILTER` |
| `.seg` `#viewChat` / `#viewCard` | `LinmSegment` | chat↔card · **≠** list↔map |
| `#groupPerson` | Checkbox / Toggle | client sort name+time |
| `.filter-chip` | Chip | from–to · group · scope `supervise-road` |
| `.summary` cols | SummaryCell ×3 | Khu · VP · Phòng · expand groups |
| `.group-row` | ListRow toggle | query `group=` |
| `.thread` / `.bubble` | ThreadBubble | chat mode · §B bind |
| `.rich-card` | `LinmRichCheckinCard` | card mode · §B · tap → detail |
| `.rc-thumb` / `.bubble-thumb` | Thumb RO | PhotoLocalIds · **cấm** upload |
| `#reviewBtn` / `.review-btn` | TextButton | open `DES-MOB-JRN-SIGN` |
| `.cap-hint` | Text muted | when total > loaded · **≠** load-more pageSize 20 |
| `#filterSheet` | Modal / bottom sheet | from/to · Apply/Today · **không** search/route |
| `#signSheet` | Modal / bottom sheet | note + pad · Save / Clear pad / Clear API |
| `#signNote` / `#signPad` | TextArea + SignaturePad | required for save |
| `.field-input` sheet | kit TextField / DateField | **cấm** raw M3 BasicTextField |
| `#state-empty` / `#state-error` / `#state-guest` | Empty / Error | **cấm** fake rows |
| `.toast` / `.nav-cue` | Toast / Snackbar | loadFail · nav cue · **cấm** toast giả filter |
| `patrolType` lock | Hidden query | always `Tuần đường` · pageSize 500 · **cấm** omit |
| export / FilterBar Excel | — | **none** · **cấm** invent |
| map seg / map embed / GPS capture | — | **OUT** · ≠ `giam-sat-tuan-duong` |
| journal-lines / attendance-logs primary | — | **OUT** |
| invent receiver-sign path | — | **OUT** · web path only · SA GAP |

**kit_missing_confirm:** `implement_kit` — TopBar · Segment · ThreadBubble · RichCheckinCard · SummaryCell · filter sheet · sign sheet (TextArea+Pad) · Empty/Error · CapHint · Toast dual.

**Bind:** GET `patrol/check-ins?patrolType=Tuần đường&pageSize=500` · Bearer Mobile.Bff · filterScope `supervise-road` · POST `patrol/check-ins/receiver-sign` (+clear) · **cấm** invent · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** POST check-in mới.

**Cấm:** WebView HTML-as-app · demoItems SSOT · map tab · export toolbar · primary journal-lines · omit patrolType · pageSize 20 load-more · toast giả filter · fake signed.

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 feature=giam-sat-tk-gs-td -->
