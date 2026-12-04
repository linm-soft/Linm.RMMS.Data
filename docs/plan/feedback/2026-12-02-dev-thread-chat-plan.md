# Trao đổi với Dev (chat) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Đổi tab «Trao đổi với Dev» ở Chi tiết góp ý thành màn chat theo phương án B (thanh ghim tin chờ duyệt, gợi ý «Cần sửa», thẻ link thiết kế, vuốt ở đáy để tải tin mới, kéo lên đầu để tải tin cũ), và áp «vuốt ở đáy» cho Chat sự cố + Chat công việc.

**Architecture:** BE thêm phân trang tùy chọn `before`/`take` cho `GET feedbacks/{id}/messages` (không tham số = như cũ), BFF chuyển query string. FE thêm prop tùy chọn cho `LinmChatThread` / `LinmChatComposer` / `LinmChatToolbar` (không truyền = giống hệt hiện tại), logic thuần tách ra file `.ts` có test, `DevThreadPanel` viết lại bằng các control chung + `DevPinnedBar` mới.

**Tech Stack:** .NET 8 + EF Core + xUnit (BE) · React 18 + TS + CSS modules, test `node --test` (Node 24, strip types) (MFE).

**Spec:** `docs/plan/feedback/ux-design.md` · prototype https://claude.ai/artifact/N6cWuAyeBuXM97MCsftfBD khung B.

**Repos:** MFE `d:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile` (nhánh `dev`, đang có file sửa dở **không thuộc task** — không đụng, không stage) · BE `d:\AI-QLBD\Linm.RMMS.WebService` (nhánh `dev`).

## Global Constraints

- **Không commit** khi user chưa yêu cầu (ux-design Step 7). Mỗi task kết thúc bằng checkpoint liệt kê file đã đổi; commit chỉ khi user nói, và chỉ đúng file task (Top 15 · WORKSPACE-SPLIT-02).
- Không đổi schema, không migration. Không bump version (Top 17).
- `GET …/messages` **không tham số** phải trả đúng như hiện nay: toàn bộ, `CreatedAt` tăng dần (Top 16).
- `take` kẹp 1–100. FE trang đầu `take=30`.
- Prop mới trên control chung đều **tùy chọn**; không truyền → markup + hành vi y như cũ. Giữ mọi `data-zone` / `data-field` / `id` cũ.
- Nhãn mới: thêm vào lookup static của màn + `labelOf(L, key, fallback)` (Top 9), không hardcode chuỗi trong JSX.
- Token: dùng `--rmms-mc-*` trong `chatShell.module.css`; thanh ghim nền `#fff8e6`, viền `#f0dca8`, chữ `#7a5300` (thêm token `--rmms-mc-pending-bg|line|on`).
- Nút: hai nút cùng một hàng, phụ trái (viền primary 1.5px) chính phải (nền primary) — `button-dock.md`; một nút → full width.
- `useEffect` + `setTimeout(fn,0)` + `clearTimeout` (Top 8).

## Review Focus

1. Gợi ý «Cần sửa: » bấm xong rồi gửi ngay (chỉ có tiền tố) → nút gửi phải khóa; ghi chú sửa rỗng không được đi lên BE. → test `reviseNote` (Task 2).
2. Vuốt liên tục ở đáy khi đang tải → chỉ một request; thả tay giữa chừng (< ngưỡng) → không tải. → test `shouldPullNewer` (Task 2).
3. Tải tin mới trả trang chồng lên tin đã có, hoặc tin mình vừa gửi đã có trong list → không lặp, vẫn tăng dần theo `createdAt`. → test `mergeMessages` (Task 2).
4. Tải tin cũ ở đầu → màn không được nhảy; tin đang đọc giữ nguyên chỗ. → test `restoreScrollTop` (Task 2).
5. URL trong body dính dấu câu `…/abc).` hoặc có nhiều URL / không URL → thẻ link đúng URL đầu `claude.ai`, không dấu câu. → test `designLink` (Task 2).

---

### Task 1: BE — phân trang tin nhắn góp ý

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackMessageRules.cs`
- Modify: `api/src/RMMS.Service.Api/Domains/Integration/Services/IAppFeedbackMessageService.cs:9`
- Modify: `api/src/RMMS.Service.Api/Domains/Integration/Services/AppFeedbackMessageService.cs:38-48`
- Modify: `api/src/RMMS.Service.Api/Domains/Integration/Controllers/AppFeedbacksController.cs:141-148`
- Modify: `bff/domains/integration/LINM.RMMS.Integration.Bff/Controllers/AppFeedbacksBffController.cs` (`ListMessages`)
- Test: `api/tests/RMMS.Service.Api.Tests/AppFeedbackMessagePagingTests.cs`

**Interfaces:**
- Produces: `GET api/v1/integration/feedbacks/{id}/messages?before={Guid}&take={int}` → `ApiResponse<List<AppFeedbackMessageDto>>` (tăng dần).
- Produces: `static int? AppFeedbackMessageRules.ClampTake(int? take)` · `static IQueryable<AppFeedbackMessageEntity> AppFeedbackMessageRules.PageBefore(IQueryable<AppFeedbackMessageEntity> q, DateTime? beforeAt, int take)` (trả tăng dần).
- Produces: `Task<List<AppFeedbackMessageDto>?> ListAsync(Guid feedbackId, Guid? before = null, int? take = null, CancellationToken ct = default)`.

- [ ] **Step 1: Viết test fail** — `AppFeedbackMessagePagingTests` (LINQ-to-objects qua `.AsQueryable()`, 5 entity `CreatedAt` = t0..t4):
  - `ClampTake_null_stays_null` → `Assert.Null(ClampTake(null))`
  - `ClampTake_bounds` → `ClampTake(0)==1`, `ClampTake(500)==100`, `ClampTake(30)==30`
  - `PageBefore_without_anchor_returns_latest_ascending` → `PageBefore(q, null, 2)` ids = `[t3, t4]`
  - `PageBefore_with_anchor_returns_older_ascending` → `PageBefore(q, t3, 2)` ids = `[t1, t2]`
  - `PageBefore_past_start_returns_rest` → `PageBefore(q, t1, 30)` ids = `[t0]`
- [ ] **Step 2:** `dotnet test api/tests/RMMS.Service.Api.Tests --filter AppFeedbackMessagePagingTests` → FAIL (không có `ClampTake`).
- [ ] **Step 3:** Thêm `ClampTake`, `PageBefore` vào `AppFeedbackMessageRules`. `PageBefore`: `where CreatedAt < beforeAt` (nếu có) → `OrderByDescending(CreatedAt).ThenByDescending(Id).Take(take)` → đảo lại tăng dần (`OrderBy(CreatedAt).ThenBy(Id)`). Ghi chú code: tin trùng đúng `CreatedAt` với anchor bị bỏ qua — chấp nhận (tin người gửi, không trùng ms).
- [ ] **Step 4:** `ListAsync(feedbackId, before, take, ct)`: `take = ClampTake(take)`; `take is null` → query cũ nguyên văn. Có `take`: `before` có → đọc `CreatedAt` của tin `before` thuộc đúng `feedbackId` (không thấy → coi như không có anchor) → `PageBefore`. Cập nhật interface.
- [ ] **Step 5:** Controller `GetMessages(Guid id, [FromQuery] Guid? before, [FromQuery] int? take, CancellationToken ct)` → `_messages.ListAsync(id, before, take, ct)`. BFF `ListMessages` → `$"api/v1/integration/feedbacks/{id}/messages" + QueryString()`.
- [ ] **Step 6:** `dotnet test api/tests/RMMS.Service.Api.Tests` → PASS toàn bộ (gồm `AppFeedbackMessageRulesTests`). `dotnet build` solution API + BFF → 0 error.
- [ ] **Step 7: Checkpoint** — liệt kê 6 file trên; không commit.

### Task 2: FE — service + logic thuần (có test)

**Files:**
- Modify: `src/services/feedback/endpoint.ts:150-155`
- Create: `src/shared/chat/chatPaging.ts` · Test: `src/shared/chat/chatPaging.test.ts`
- Create: `src/pages/WebRmmsFeedback/devPinned.ts` · Test: `src/pages/WebRmmsFeedback/devPinned.test.ts`

**Interfaces:**
- Produces (endpoint): `messages(id: string, opts?: { before?: string; take?: number }): Promise<DevMessage[]>` — thêm `?before=&take=` khi có.
- Produces (`chatPaging.ts`):
  - `mergeMessages<T extends { id: string; createdAt: string }>(current: T[], incoming: T[]): T[]` — gộp theo `id` (bản `incoming` thắng), sắp tăng dần `createdAt`, hòa thì giữ thứ tự cũ.
  - `PULL_THRESHOLD_PX = 64`
  - `shouldPullNewer(s: { atBottom: boolean; pulledPx: number; busy: boolean }): boolean`
  - `isAtBottom(el: { scrollTop: number; scrollHeight: number; clientHeight: number }, slackPx = 8): boolean`
  - `restoreScrollTop(prev: { scrollTop: number; scrollHeight: number }, nextScrollHeight: number): number` = `prev.scrollTop + (next - prev.scrollHeight)`
  - `hasOlderPage(received: number, take: number): boolean` = `received === take`
- Produces (`devPinned.ts`):
  - `pinnedOpen(rows: DevMessage[]): DevMessage | null` — tin `state==='open'` có `createdAt` lớn nhất.
  - `findLinks(body: string): string[]` — `https?://…`, bỏ dấu câu cuối `.,;:!?)»”'"`.
  - `designLink(body: string): string` — link đầu tiên có host `claude.ai` (hoặc `*.claude.ai`), không có → `''`.
  - `REVISE_PREFIX_KEY = 'dev.suggest.revise'` · `OTHER_PREFIX_KEY = 'dev.suggest.other'`
  - `reviseNote(draft: string, prefix: string): string` — bỏ tiền tố (nếu đầu chuỗi) rồi `trim()`; rỗng → `''`.
  - `suggestionKeys(m: DevMessage | null): ('revise' | 'other')[]` — `approval` → `['revise']`, `question` → `['other']`, khác / null → `[]`.

- [ ] **Step 1: Test fail** `chatPaging.test.ts`:
  - `mergeMessages dedupes by id and sorts` → current `[a@1,b@2]`, incoming `[b'@2,c@3]` → ids `[a,b,c]`, `b` là `b'`.
  - `shouldPullNewer` → `{atBottom:true,pulledPx:64,busy:false}` true; `pulledPx:63` false; `busy:true` false; `atBottom:false` false.
  - `isAtBottom` → `{scrollTop:492,scrollHeight:1000,clientHeight:500}` true; `scrollTop:400` false.
  - `restoreScrollTop({scrollTop:10,scrollHeight:1000},1600) === 610`.
  - `hasOlderPage(30,30)` true, `(12,30)` false.
- [ ] **Step 2: Test fail** `devPinned.test.ts` (dùng helper `msg()` như `devThread.test.ts`):
  - `pinnedOpen picks newest open` → open@1, answered@3, open@2 → id của open@2; không có open → `null`.
  - `designLink trims punctuation` → `'Xem (https://claude.ai/artifact/abc).'` → `'https://claude.ai/artifact/abc'`; `'https://x.com/a https://claude.ai/b'` → `'https://claude.ai/b'`; `'không link'` → `''`.
  - `reviseNote strips prefix` → `('Cần sửa: ', 'Cần sửa: ')` → `''`; `('Cần sửa: thêm lọc', 'Cần sửa: ')` → `'thêm lọc'`; `('đổi màu', 'Cần sửa: ')` → `'đổi màu'`.
  - `suggestionKeys` → approval `['revise']`, question `['other']`, error `[]`, null `[]`.
- [ ] **Step 3:** `node --test src/shared/chat/chatPaging.test.ts src/pages/WebRmmsFeedback/devPinned.test.ts` → FAIL (module chưa có).
- [ ] **Step 4:** Viết `chatPaging.ts`, `devPinned.ts`, sửa `endpoint.messages`. Import kiểu như `devThread.ts` (đuôi `.ts`) để chạy được bằng `node --test`.
- [ ] **Step 5:** Chạy lại lệnh Step 3 + `node --test src/pages/WebRmmsFeedback/devThread.test.ts` → PASS.
- [ ] **Step 6: Checkpoint** — liệt kê 5 file; không commit.

### Task 3: FE — prop tùy chọn cho control chat dùng chung

**Files:**
- Modify: `src/shared/chat/LinmChatThread.tsx` · `LinmChatComposer.tsx` · `LinmChatToolbar.tsx` · `chatShell.module.css` · `index.ts`

**Interfaces:**
- Consumes: `isAtBottom`, `shouldPullNewer`, `restoreScrollTop`, `PULL_THRESHOLD_PX` (Task 2).
- Produces — `ChatBubble` thêm tùy chọn: `meta?: React.ReactNode` (dòng trên nội dung) · `extra?: React.ReactNode` (dưới nội dung, trên giờ) · `collapsible?: boolean` · `anchorId?: string` (gắn `data-msg-id`).
- Produces — `LinmChatThreadProps` thêm tùy chọn:
  - `collapseLines?: number` (mặc định không gập; Góp ý truyền `6`) · `expandLabel?: string` · `collapseLabel?: string`
  - `onPullNewer?: () => Promise<void>` · `pullLabels?: { idle: string; loading: string; done: (hhmm: string) => string }`
  - `onLoadOlder?: () => Promise<void>` · `hasOlder?: boolean` · `olderLabel?: string`
  - `scrollToId?: string | null` · `onScrolledTo?: () => void` (cuộn tới `data-msg-id`, xong gọi callback)
- Produces — `LinmChatComposerProps` thêm tùy chọn: `draft?: string` + `onDraftChange?: (v: string) => void` (có `draft` → controlled; không → state nội bộ như cũ) · `suggestions?: { key: string; label: string; onPick: () => void }[]` (hàng chip nhỏ trên ô nhập, chỉ hiện khi ô trống) · `contextBar?: { label: React.ReactNode; closeLabel: string; onClose: () => void } | null` · `canSend?: (text: string) => boolean` (thêm điều kiện khóa nút).
- Produces — `LinmChatToolbarProps.showReload?: boolean` (mặc định `true`).

- [ ] **Step 1:** Thread — gập: bong bóng `collapsible` và `collapseLines` có → class `.clamp` (`-webkit-line-clamp: var(--clamp)`), nút «Xem thêm/Thu gọn» chỉ hiện khi nội dung thực sự tràn (đo `scrollHeight > clientHeight` sau render). Render `meta`, `extra`.
- [ ] **Step 2:** Thread — vuốt ở đáy (chỉ khi có `onPullNewer`): touchstart/touchmove/touchend trên list; đang `isAtBottom` và kéo lên ≥ `PULL_THRESHOLD_PX` → gọi một lần (`shouldPullNewer` với `busy`). Wheel `deltaY>0` khi đã ở đáy cũng tính. Dải chân list là `<button>` (bấm = tải, cho bàn phím/desktop) với 3 trạng thái idle / loading (spinner) / done «… HH:mm». Sau khi tải, tin mới ở đáy thì ghim xuống đáy như hiện tại.
- [ ] **Step 3:** Thread — tải tin cũ (chỉ khi `onLoadOlder` + `hasOlder`): `scrollTop <= 40` → gọi một lần; trước gọi lưu `{scrollTop, scrollHeight}`, sau render đặt `scrollTop = restoreScrollTop(...)`; hiện dòng `olderLabel` ở đầu khi đang tải. Không ghim xuống đáy khi chèn tin cũ.
- [ ] **Step 4:** Composer — `draft/onDraftChange`, `suggestions`, `contextBar`, `canSend`. Giữ nguyên luật Enter / Ctrl+Enter / IME. Toolbar — `showReload`.
- [ ] **Step 5:** CSS: `.clamp`, `.moreBtn`, `.pullStrip`, `.spinner`, `.suggestRow`, `.suggestChip` (min-height 32px, 13px), `.contextBar`, `.pinBar` (dùng ở Task 4), token `--rmms-mc-pending-*`. Export kiểu mới qua `index.ts`.
- [ ] **Step 6:** `yarn typecheck` → 0 lỗi. Mở Chat sự cố (chưa đổi page) ở 390×844: giao diện + gửi tin giống hệt trước.
- [ ] **Step 7: Checkpoint** — liệt kê 5 file; không commit.

### Task 4: FE — tab Trao đổi với Dev theo khung B

**Files:**
- Modify (viết lại): `src/pages/WebRmmsFeedback/DevThreadPanel.tsx`
- Create: `src/pages/WebRmmsFeedback/DevPinnedBar.tsx`
- Modify: `src/pages/WebRmmsFeedback/lookupStatic.ts` (nhãn) · `styles.module.css` (khung dev) · `FeedbackDetailPage.tsx:334-346` (tab dev chiếm hết chiều cao, không cuộn cả trang)

**Interfaces:**
- Consumes: Task 2 (`endpoint.messages(opts)`, `mergeMessages`, `hasOlderPage`, `pinnedOpen`, `designLink`, `findLinks`, `reviseNote`, `suggestionKeys`), `devThread.ts` (`actionsFor`, `answerBody`), Task 3 props.
- Produces: `DevPinnedBar: React.FC<{ message: DevMessage; busy: boolean; onJump: () => void; onAnswer: (a: { decision?: string; choice?: string; text: string }) => void }>`.
- `DevThreadPanel` giữ props `{ feedbackId, onLoaded? }` và `data-zone="FEEDBACK-DEV-THREAD"`.

Nhãn mới (`FEEDBACK_LOOKUP_STATIC`, key → fallback): `dev.pin.approval` «Dev chờ duyệt bước» · `dev.pin.error` «Dev báo lỗi» · `dev.pin.question` «Dev hỏi» · `dev.jump` «Xem tin ↑» · `dev.design` «Bản thiết kế» · `dev.viewDesign` «Xem thiết kế ↗» · `dev.suggest.revise` «Cần sửa: » · `dev.suggest.other` «Khác: » · `dev.reviseBar` «Ghi chú sửa cho bước» · `dev.otherBar` «Trả lời khác cho câu hỏi» · `dev.cancel` «Huỷ» · `dev.more` «Xem thêm» · `dev.less` «Thu gọn» · `dev.pull.idle` «Vuốt lên để tải tin mới» · `dev.pull.loading` «Đang tải tin mới…» · `dev.pull.done` «Đã cập nhật lúc» · `dev.older` «Đang tải tin cũ…» · `dev.pending` (có sẵn «Chờ duyệt») · `dev.answered` «Đã trả lời» · `dev.empty` «Chưa có trao đổi» · `dev.emptyHint` «Tin của Dev sẽ hiện ở đây.»

- [ ] **Step 1:** State: `rows` (tăng dần), `hasOlder`, `mode: null | { kind: 'revise' | 'other'; target: DevMessage }`, `draft`, `busy`, `scrollToId`. Tải đầu `messages(id,{take:30})`; tin mới: `messages(id,{take:30})` → `mergeMessages`; tin cũ: `messages(id,{before: rows[0].id, take:30})` → `mergeMessages`, `hasOlder = hasOlderPage(n,30)`. `onLoaded(rows)` sau mỗi lần đổi (badge `openCount` giữ nguyên).
- [ ] **Step 2:** Map `DevMessage` → `ChatBubble`: `isMine = authorKind==='admin'`; tin dev `meta` = «{authorName} · {bước}» + nhãn «Chờ duyệt» (open) / «✓ {choice|decision label}» (answered); `extra` = thẻ «Bản thiết kế» khi `designLink(body)` (anchor `target="_blank" rel="noopener noreferrer"`) + link thường cho URL còn lại + `<details>` đính kèm; `collapsible: true` cho tin dev; `anchorId = id`. Bỏ nút hành động trong bong bóng.
- [ ] **Step 3:** `DevPinnedBar` cho `pinnedOpen(rows)`: `approval` → «{dev.pin.approval} {bước}» + `dev.jump` + hàng [`dev.viewDesign` (link, phụ) nếu có `designLink`] [`dev.approve` (chính)], không link → Duyệt full width; `error` → [`dev.skip` phụ][`dev.retry` chính]; `question` → chip mỗi `option`. Gọi `answerBody` như cũ. Ẩn khi `mode` đang bật.
- [ ] **Step 4:** Composer: `suggestions` từ `suggestionKeys(pinned)` (chỉ khi `draft` rỗng): `revise` → `setMode({kind:'revise',target})` + `setDraft(label)`; `other` tương tự. `contextBar` theo `mode` («{dev.reviseBar} {bước}» / `dev.otherBar`) + ✕ → thoát mode, xoá draft. `canSend` = có mode ? `reviseNote(draft, prefix) !== ''` : `draft.trim() !== ''`. Gửi: mode `revise` → `answerBody(target,{decision:'revise', text: reviseNote(...)})`; `other` → `{choice: note, text: note}`; không mode → `{text}`. Xong → tải tin mới + ghim đáy.
- [ ] **Step 5:** Layout: khi `tab==='dev'`, `FeedbackDetailPage` cho root là cột `height:100%`/`min-height:0`, tab cố định, panel `flex:1` — chỉ list cuộn, composer luôn thấy (giống `.phone/.threadPane` của Chat sự cố). Tab «Chi tiết góp ý» không đổi.
- [ ] **Step 6:** `yarn typecheck` + `yarn lint` → 0 lỗi; `node --test` 3 file test feedback → PASS.
- [ ] **Step 7:** Chạy app 390×844, đối chiếu khung B từng phần: thanh ghim, Duyệt → thanh mất + bong bóng «✓», «Cần sửa: » → dải ngữ cảnh, gửi chỉ tiền tố bị khóa, thẻ link mở tab mới, tin dài gập 6 dòng, vuốt đáy, kéo đầu (feedback > 30 tin — tạo dữ liệu qua `POST …/messages` ở local). Ghi lệch (nếu có) + lý do.
- [ ] **Step 8: Checkpoint** — liệt kê file; không commit.

### Task 5: FE — Chat sự cố + Chat công việc dùng vuốt ở đáy

**Files:**
- Modify: `src/pages/WebRmmsIncidentChat/IncidentChatPage.tsx` (+ lookup `incident.chat.pull.*`) · `src/pages/WebRmmsMntChat/MntChatPage.tsx` (+ lookup `work.chat.pull.*`)

**Interfaces:**
- Consumes: Task 3 `showReload`, `onPullNewer`, `pullLabels`.

- [ ] **Step 1:** `LinmChatToolbar showReload={false}` (vẫn render khi `isFollower` để còn nút tắt thông báo; toolbar rỗng → không render). `LinmChatThread onPullNewer={() => chat.refresh()}` + `pullLabels` từ lookup: `*.chat.pull.idle` «Vuốt lên để tải tin mới» · `*.chat.pull.loading` «Đang tải tin mới…» · `*.chat.pull.done` «Đã cập nhật lúc». Nhãn `*.chat.reload` giữ trong lookup (không xoá).
- [ ] **Step 2:** `yarn typecheck` → 0 lỗi. Chạy hai màn: vuốt đáy tải tin mới, gửi tin, tắt/bật thông báo vẫn chạy.
- [ ] **Step 3: Checkpoint** — liệt kê file; không commit.

### Task 6: Verify + ghi chú

- [ ] **Step 1:** MFE `yarn typecheck` · `yarn lint` · `yarn build` → pass. BE `dotnet build` (API + BFF) · `dotnet test api/tests/RMMS.Service.Api.Tests` → pass. Không docker rebuild (không migration).
- [ ] **Step 2:** Đối chiếu prototype khung B: lệch = 0 hoặc liệt kê lệch + lý do.
- [ ] **Step 3:** Một dòng vào `specs/feedback/ui/design.md` + `specs/feedback/implement/*.md` (link `docs/plan/feedback/ux-design.md`). Sửa harness card `docs/harness/cards/gop-y.md` mục 3.8 / 5 (Dev thread) + chạy `harness-check`.
- [ ] **Step 4:** Báo: `UX design Chi tiết góp ý · phương án B · Góp ý + Chat sự cố + Chat công việc · lệch {n}` + danh sách file từng repo. Hỏi user có commit không.
