# Frontend assignment — Mobile WebView Interaction (Mantine)

## Live demo
- Vercel URL: https://frontend-assignment-hazel-zeta.vercel.app

## Public repository
- GitHub URL: https://github.com/VanBa311200/frontend-assignment

## Run locally
```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## 1) UI framework chosen and why
I used **Mantine** as the required component framework because it provides reliable mobile-friendly primitives (Button, TextInput, Paper, ScrollArea, Stack, Group) and makes consistent spacing/typography straightforward while still allowing low-level CSS control for WebView constraints.

## 2) WebView-specific approach
### Safe areas (notch + home indicator)
- Added `viewport-fit=cover` in `src/app/layout.tsx`.
- Used CSS env vars in `src/app/globals.css`:
  - `env(safe-area-inset-top)` for fixed header padding.
  - `env(safe-area-inset-bottom)` for fixed bottom action bar padding.
  - Left/right inset support for landscape/notch devices.

### Scroll chaining / pull-to-refresh
- Locked document scrolling with `html, body { overflow: hidden; overscroll-behavior: none; }`.
- Made only the middle area scrollable via `overflow-y: auto` + `overscroll-behavior-y: contain`.
- Result: only content list scrolls; page/body bounce is prevented.

### Virtual keyboard handling
- Added `useKeyboardInset` hook (`src/hooks/useKeyboardInset.ts`) using `window.visualViewport`.
- The hook computes keyboard overlap and updates CSS variable `--kb-offset`.
- Bottom action bar uses `padding-bottom: calc(safe-area + kb-offset + spacing)` so input/button remain visible when keyboard opens.

### Touch target sizes
- Enforced mobile touch targets with min height >= 44px for primary controls.

## 3) Passing auth token from native wrapper to this React WebView
Recommended production flow:
1. Native app injects token after WebView load through a secure bridge (`postMessage` / platform bridge APIs).
2. Web app receives token in memory (React state or in-memory store), not in URL.
3. API calls attach `Authorization: Bearer <token>`.
4. On token refresh/logout, native sends updated token event and web app clears or replaces in-memory value.

Security notes:
- Avoid query-string tokens in production links.
- Avoid persisting long-lived tokens in localStorage when possible.
- Keep token lifetime short and refresh via native-controlled flow.

## Project structure
- `src/app/layout.tsx`: MantineProvider + viewport configuration.
- `src/app/page.tsx`: mounts the mobile interaction view.
- `src/components/MobileInteractionView.tsx`: fixed header, scrollable list (20 items), fixed bottom input bar.
- `src/hooks/useKeyboardInset.ts`: visual viewport keyboard offset logic.
- `src/app/globals.css`: safe-area, scroll isolation, and touch-target styles.
