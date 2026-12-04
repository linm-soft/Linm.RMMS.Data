# HTML → native map — cham-cong

Cite SSOT `docs/html-to-native-map.md` · DES-MOB-ATT. Feature deltas (hub `ATT-01` / `#sc-attendance`):

| Demo / web / prototype | Kit dual | Notes |
|------------------------|----------|-------|
| `#sc-attendance` `data-des-id=DES-MOB-ATT` | screen owner | `data-feature=web-rmms-attendance` |
| `.large-title` | `LinmLargeTitle` | «Chấm công» |
| `.seg` `#seg-patrol` / `#seg-att` | `LinmSegment` | idx 0 pop · idx 1 owner |
| `.hero-card` `#att-hero` | `LinmHeroCard` | green gradient · status + GPS |
| `.hero-eyebrow` | Text caption | «Chấm công theo định vị» |
| `.hero-title` | Text title | Chưa / Đã chấm vào |
| `.hero-meta` | Text meta | Vị trí · Ca · ngày · empty «—» |
| `.btn-white` `#checkIn` | `LinmHeroAction` primary | Pattern B · POST + GPS |
| `.btn-ghost` `#report` | `LinmHeroAction` ghost | → cham-cong-report |
| `.section-label` | `LinmSectionLabel` | «7 ngày gần đây» |
| `.row` dayRows | `LinmListRow` + Badge | tap → day |
| `.badge.green` / gray / warn | Badge | Đủ công / Nghỉ / Lệch zone |
| `.empty` | EmptyState | GET `[]` · **cấm** demoDays |
| `#gpsDeny` modal | `GpsDenyModal` `DES-MOB-GPS-DENY` | deny · **không** POST |
| `.toast` | `LinmToast` / Snackbar | success / API error · **cấm** raw alert |
| filter / Excel toolbar | — | **none** · **cấm** invent |
| `#sc-supervise*` / Face-NFC | — | **OUT** · không gộp |

**kit_missing_confirm:** `implement_kit` — LargeTitle · Segment · HeroCard/Action · SectionLabel · ListRow · GpsDenyModal · Toast dual.

**Bind:** GET+POST `patrol/attendance-logs` · Bearer Mobile.Bff · **cấm** invent `/attendance/report|zones` · **cấm** ERP.* · **cấm** mfeStdUrl.

**Cấm:** WebView HTML-as-app · demoDays SSOT · fake GPS · `disabled={!canCheckIn}` · gộp supervise / Face-NFC.
