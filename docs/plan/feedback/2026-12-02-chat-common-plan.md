# Chat dùng chung từ common — Implementation Plan (bổ sung)

> Nối tiếp `2026-12-02-dev-thread-chat-plan.md`. User chốt 2026-12-02: **Hook + control** vào common · **làm luôn** tin cũ cho chat hội thoại (`before`) · RMMS **xoá bản local, commit riêng**.

**Goal:** Một bản duy nhất trong `@linm-soft-org/linm-web-common-components` cho: vuốt ở đáy tải tin mới, kéo lên đầu tải tin cũ (giữ chỗ cuộn), gập tin dài, composer có gợi ý / dải ngữ cảnh. `ChatTab`, `CommentsTab` (common) và 3 màn RMMS dùng chung.

**Repos (đều nhánh `dev`):** MessageService `d:\API-CORE\Linm.Platform.MessageService` · common `d:\MFE-COMMON\Linm.Web.Common.Components` · RMMS MFE `d:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile`.

## Global Constraints

- Tên trong common chung chung, không domain (Top 14): không «Rmms», «Feedback», «Dev». `DevPinnedBar` / `devPinned.ts` ở lại RMMS.
- Common: **COMMON-PUBLISH-01** — sửa xong hỏi `common_publish`; RMMS chỉ nâng version **sau khi user báo bản registry**. Cấm `file:` / `npm link` / copy tạm. Không sửa `"version"` (Top 17).
- Prop mới đều tùy chọn; `ChatTab` / `CommentsTab` giữ API cũ (`hasMore`, `onLoadMore` vẫn chạy).
- `GET …/messages` không `before` → như cũ. `after` và `before` cùng có → 400.
- Không commit khi user chưa yêu cầu.

## Review Focus

1. Snapshot tải tin cũ chỉ được tiêu thụ trong layout effect khi số dòng đổi (lỗi I1 — `ChatTab`/`CommentsTab` hiện đang dính, sửa luôn).
2. Composer giữ một dạng root suốt đời (lỗi C1).
3. `before` không tìm thấy → trả rỗng (không trả trang mới nhất — M1).
4. `useConversationChat.loadOlder` gọi khi đang `refresh` → không mất tin, không trùng.
5. `ChatTab` vuốt xuống ở đầu (>50px, hành vi cũ) vẫn tải tin cũ.

---

### Task A: MessageService — `before`

- Modify: `api/src/Message.Api/Core/Interfaces/IConversationChatService.cs` · `Application/Services/ConversationChatService.cs` · `Presentation/Controllers/ConversationsController.cs`
- `ListAsync(key, type, after, before, pageSize, ct)`; controller `[FromQuery] Guid? before`. `before` có: anchor = `CreatedAt` của tin đó (không thấy → `Items = []`); lấy `CreatedAt < anchor` → `OrderByDescending.Take(pageSize)` → đảo tăng dần; không tính totals. `after` + `before` → `ArgumentException` → 400.
- Không có test project: thêm `api/tests/Message.Api.Tests` (xUnit) chỉ khi đã có sẵn chỗ; nếu không → hàm thuần `ConversationPaging.Older(IQueryable, DateTime, int)` + test trong project test mới nhỏ. Verify: `dotnet build` slnx + test.
- BFF: không đổi (đã chuyển query string).

### Task B: common — logic thuần + hook

- Create `src/utils/chatThreadPaging.ts` (+ `.test.ts`): chuyển nguyên `mergeMessages`, `PULL_THRESHOLD_PX`, `shouldPullNewer`, `isAtBottom`, `restoreScrollTop`, `hasOlderPage`, `composerWrapped`, `keepOlderSnapshot` từ RMMS `chatPaging.ts` (test chuyển theo).
- Create `src/hooks/useChatThreadPaging.ts`: `useChatThreadPaging(listRef, { itemCount, onPullNewer?, onLoadOlder?: () => Promise<number|void>, hasOlder, olderTriggerPx = 40, pullDownAtTopPx? })` → `{ pull: 'idle'|'loading'|'done', stamp, olderBusy, pullNewer() }`. Gồm: ghim đáy khi số dòng đổi, snapshot tin cũ (I1), touch/wheel ở đáy, kéo lên đầu, vuốt xuống ở đầu (tùy chọn, cho hành vi cũ của ChatTab/CommentsTab). `onLoadOlder` trả `void` → coi như có dòng (tương thích).
- Export qua `src/hooks/index.ts` + `src/utils/index.ts`.

### Task C: common — control

- Create `src/components/shared/LinmChatThread/` (Thread + `ChatPullStrip` + CSS module) và `src/components/shared/LinmChatComposer/` — chuyển từ RMMS, dùng `useChatThreadPaging`. Token CSS `--linm-chat-*` (giá trị mặc định = `--rmms-mc-*` hiện tại; consumer override được).
- `ChatTab`, `CommentsTab`: thay khối scroll/touch tự viết bằng `useChatThreadPaging`; thêm prop tùy chọn `onPullNewer?`, `pullLabels?`. Hành vi cũ giữ nguyên.
- `useConversationChat`: thêm `loadOlder(): Promise<number>` + `hasOlder` (trang `open` đầy = có thể còn); `conversationChatEndpoint.list(target, ticket, { after?, before? }, pageSize)` — giữ chữ ký cũ `(target, ticket, afterId?, pageSize)` bằng overload.
- Verify: `npm run build` · `node --test` các test thuần.
- **Dừng: AskQuestion `common_publish`.**

### Task D: RMMS — dùng bản common (sau khi user báo version)

- `yarn up`/`/upgrade-common-components` đúng version user đưa.
- `IncidentChatPage`, `MntChatPage`, `DevThreadPanel` import `LinmChatThread` / `LinmChatComposer` / helpers từ common; chat sự cố + công việc thêm `onLoadOlder={chat.loadOlder}` `hasOlder={chat.hasOlder}`. `useRmmsChat` giữ (map item).
- Commit riêng: xoá `src/shared/chat/LinmChatThread.tsx`, `LinmChatComposer.tsx`, `chatPaging.ts(+test)`, CSS trùng; giữ `LinmChatToolbar` nếu common không có (hoặc chuyển nếu generic).
- Verify: typecheck · build · test; chạy 3 màn.
