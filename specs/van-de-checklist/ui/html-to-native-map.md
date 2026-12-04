# HTML → native map — van-de-checklist

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `INC-CFG` / DES-MOB-INC-CFG):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `IncidentChecklistConfigPage` zone `INC-CFG` `#incCfgPage` | sheet page scroll | TopBar + pick\|catalog\|confirm · **không** TabBar |
| sheetTitle «Mẫu kiểm tra theo loại tài sản» | `LinmLargeTitle` / `LinmTopBar` | back → `van-de` |
| assetLabel / assetSearch | SectionLabel + search | fold VN · GET `integration/asset-types` |
| assetPickRow | pressable ListRow | setAsset · GET checklist |
| pickHint | Caption | «Chọn loại tài sản.» |
| loading | indicator / Caption | «Đang tải mẫu…» |
| errorBanner | Banner | «Không lưu được.» · Pattern B |
| tabs (length>1) | Segment / TabRow | catalog template tabs · **≠** shell |
| emptyTabs | empty state | «Chưa có tab…» |
| tabShow / lineShow | Checkbox | PATCH `showOnTemplate` |
| tabName / lineName `data-field=checklist` | Text + EditRow | |
| btnRename* / btnUp / btnDown | RowAction | draft / sortOrder swap |
| btnDelete* | RowAction danger | Admin only · hide non-admin |
| btnAddTab | SecondaryButton | draft kind=tab |
| btnAddLine | PrimaryButton | draft kind=line · cần tab |
| checklist-confirm | confirm block | name + Lưu/Hủy |
| confirmName | TextField / RO Text | required add/rename |
| btnSave / btnCancel | Primary / Secondary | POST\|PATCH\|DELETE / clear |
| filter chips / export / Kind A–G | — | **none** · **cấm** invent |
| `.tabbar` | — | **không** trên slug push |
| van-de-moi TunnelCheck ticks | — | **OUT** · peer keep GET only |

**kit_missing_confirm:** `implement_kit` — LargeTitle/TopBar · search · list · segment · EditRow · checkbox · primary/secondary · confirm · banner dual.

**Bind:** `GET integration/asset-types` · `GET/POST/PATCH/DELETE incident/checklist` tabs·lines · Bearer Keychain · Admin packageCode · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent `van-de*` API.

**Cấm:** WebView HTML-as-app · mock catalog SSOT khi BFF OK · gộp `van-de` list / `van-de-moi` create ticks · raw alert · re-scan demo.
