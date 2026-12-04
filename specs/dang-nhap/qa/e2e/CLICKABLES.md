# Clickables — dang-nhap (Review Step 5d)

method: inventory (roleOnly=review · **cấm** live `yarn e2e-qa-mobile` / start:std / `--crawl`) · action-tree + design SSOT · prior QA CAPTURE FAIL · no PNG  
parent: `/agent-review-mobile` · feature `dang-nhap` · packKind=shell · at `2026-11-18T18:28:00.000Z`

| id | label | expectId | result | gap |
|----|-------|----------|--------|-----|
| brand | Logo app | brand | SKIP | no CORE · vision blocked |
| f-user | Tài khoản | f-user | SKIP | launch FAIL · A11 |
| f-pass | Mật khẩu | f-pass | SKIP | launch FAIL · A11 |
| btn-login | Đăng nhập | btn-login | SKIP | A9-LOGIN not run · GAP-QA-E2E-MOB-01 |
| btn-forgot | Quên mật khẩu? | btn-forgot → login-forgot | SKIP | sibling `login-forgot` **pending_confirm** |
| signal | Tín hiệu | signal | SKIP | chrome · no tap cycle |

**GAP-MOB-ACT-03:** none open — forgot already `pending_confirm` (SA/PO/TL) · **cấm** start sibling trước Approve (`GAP-MOB-ACT-06`).  
**GAP-MOB-ACT-07:** login submit = thisAction API-01 (out of crawl enqueue).

## Version meta

skillId=agent-review-mobile · skillVersion=2026.11.18.1 · status=blocked · review_confirm=fix_gaps
