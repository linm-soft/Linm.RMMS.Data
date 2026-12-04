# UX analy — phat-hien (mobile hub)

| | |
|--|--|
| feature | `phat-hien` |
| role | `/mobile-ui-ux-analy` · design hub |
| packKind | `hub` |
| peer | `tuan-kiem` · `web-rmms-cam-finding` cite · **cấm** overwrite |
| taskId | `task_87d9f102` |
| status | done |
| updatedAt | `2026-11-20T01:55:00.000Z` |

## §1 Goal

Hub phiếu phát hiện: resolve đợt Tuần kiểm đang mở → vào list findings; không đợt → CTA mở tuần kiểm; guest → login — **không** CRUD / list / form trên slug này.

## §2 Users / jobs

| Actor | Job |
|-------|-----|
| Field inspector (auth) | Vào `/phat-hien` · auto vào list nếu có đợt |
| Field (no session) | Thấy empty · tap Về tuần kiểm |
| Guest | Đăng nhập rồi quay lại resolve |

## §3 IA / zones

```
#sc-phat-hien (TK-02)
├── pageTitle Phiếu phát hiện
├── loading | empty | error | guest (mutually exclusive chrome)
├── btnToInspect (empty / error keep CTA)
└── guestLogin (!auth)
```

**Không** filter chips · export · FIND list/form/detail · multi-pick session.

## §4 Flows

| Flow | Steps |
|------|-------|
| Resolve happy | Appear · GET sessions · first Tuần kiểm active → replace `/phat-hien/:sessionId` (+ `?status=`) |
| Empty | 0 match · empty copy · tap Về tuần kiểm → `/tuan-kiem` |
| Guest | !token · Đăng nhập → login · return hub |
| Load fail | toast/inline · hub mở · CTA tuần kiểm vẫn tap |
| Deep link | forward `?status=` only when replace list |

## §5 Feedback

| Event | UI | Cấm |
|-------|-----|-----|
| loading | indicator | fake progress % |
| empty | Empty + hint | invent sample session |
| loadFail | `LinmToast` + errorText | alert / mock id |
| guest | empty + primary | silent resolve |
| resolve | replace nav (no toast) | stay hub with fake list |

## §6 Accessibility / device

| | |
|--|--|
| iOS | sim 6.9" · LargeTitle · 44pt CTA |
| Android | emulator · top app bar · 48dp CTA |
| Dual | cùng zone ids · cùng VN copy |
| Empty | «Chưa có đợt» · không placeholder mẫu |

## §7 Risks

| Risk | Mitigation |
|------|------------|
| Gộp FIND-* vào hub | Children enqueue riêng |
| Hardcode sessionId | GET BFF only · GAP-MOB-REAL-02 |
| Multi-pick invent | Web = first match · OUT P1 |
| Re-scan demo | hash skip · GAP-DES-DEMO-RESCAN-01 |

## §8 Gaps design PASS

| GAP | Design |
|-----|--------|
| GAP-MOB-PH-NAV-01 | Dual `/phat-hien` · back Field |
| GAP-MOB-PH-SCR-01 | `#sc-phat-hien` · reviewUrl dual |
| GAP-MOB-PH-API-01 | Wire GET sessions · no invent |
| GAP-MOB-PH-ACT-01 | Replace → session list peer |
| GAP-MOB-PH-KIT-01 | loading/empty/error/guest kit |

## §9 Handoff

- Prototypes dual · `html-to-native-map.md` · SA giữ Patrol sessions proxy  
- e2e = QA only · Step 4b N/A · **cấm** ERP.*  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-des-hub-20261120a |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
