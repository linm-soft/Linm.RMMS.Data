# HTML → native map — toi-gop-y-moi

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (sheet `FEEDBACK-FORM` / DES-MOB-FEEDBACK-FORM):

| Demo / web | Kit dual | Notes |
|------------|----------|-------|
| `data-zone=FEEDBACK-FORM` `#feedbackForm` | sheet form scroll | TopBar + form · **không** TabBar |
| pageTitle «Gửi góp ý» | `LinmLargeTitle` / `LinmTopBar` | back → `toi-gop-y` |
| screenName TextField | `LinmTextField` | → POST `screenName` · max 256 |
| body TextArea | `LinmTextArea` | → POST `body` · max 4000 |
| images LinImageUpload | `LinmImageUpload` / PhotoRow | purpose `app-feedback` · 0–10 |
| imageHint / pinHint | Text meta | lookup · **cấm** require image |
| pin overlay tap | mention pin overlay | local `tapNx`/`tapNy` · **không** GPS |
| formError | Text error | screenNeed / bodyNeed / imageBusy / sendFail |
| btnSend Primary | `LinmPrimaryButton` | «Gửi góp ý» · busy «Đang gửi…» |
| toast sent | `LinmToast` | «Đã gửi góp ý» · replace detail/list |
| toast pinFail | `LinmToast` | soft · keep created |
| leave dirty | confirm kit `#leave-modal` | **cấm** raw UIAlert / JS alert |
| filter / search / export / map GIS | — | **none** · **cấm** invent |
| ticket / status / PUT/DELETE | — | **OUT** · slug khác |
| `.tabbar` | — | **không** trên slug push |
| peer `feedback` Me sheet | — | **cấm** overwrite artifacts |

**kit_missing_confirm:** `implement_kit` — `LinmTextField` · `LinmTextArea` · `LinmImageUpload` · pin overlay · `LinmPrimaryButton` · confirm kit · `LinmToast` dual.

**Bind:** commit `{ uploadId, entityType: app-feedback }` → POST `integration/feedbacks` `{ screenName, body, mediaIds }` → optional POST `incident/image-marks` `{ photoId, replaceKind: Pin, marks[] }` · Bearer Keychain · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** invent feedback paths.

**Cấm:** WebView HTML-as-app · mock create 200 SSOT · gộp list/detail · require ≥1 ảnh · GPS pin.
