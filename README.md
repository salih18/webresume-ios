# WebResume for iPhone

A Capacitor 9 shell around [webresume.live](https://webresume.live), with native features (App Store
guideline 4.2): the PDF to the share sheet (Files, Print, AirDrop, Mail), recently opened résumés readable
offline, the system photo picker, haptics, swipe-back, in-app purchase (later) and push (off).

Bundle id `live.webresume.app`. Individual Apple Developer account (owner's name). iPhone only, portrait,
iOS 16+.

**Status 2026-12-17:** everything that can be done without an Apple account and a Mac. Never compiled
(no Mac, no paid CI yet); see "Not verified" below.

## Layout

| Path | What |
|---|---|
| `capacitor.config.ts` | Site host (`WR_HOST`), User-Agent token `WebResumeiOS/<version>`, offline page, allowed hosts |
| `www/offline.html`, `offline.js` | Shown when the site can't load: the résumés kept on the phone |
| `ios/App/App/WebResumeViewController.swift` | The web view: swipe-back, status-bar colour from the page's `theme-color`, portrait |
| `ios/App/App/NavigationFilter.swift` | Shows the offline page only for network errors, not for a cancelled tap |
| `ios/App/App/AppDelegate.swift` | Push callbacks (nothing registers yet) |
| `ios/App/App/PrivacyInfo.xcprivacy` | Privacy manifest: no tracking; file timestamps (C617.1), UserDefaults (CA92.1) |
| `resources/icon.svg` | App icon source (site's `webresume-appicon.svg`, square: iOS rounds it) |
| `.github/workflows/ios-simulator.yml` | Simulator build + screenshots. Manual only (macOS minutes cost 10x) |
| `STORE.md`, `store/` | App Store Connect prep: texts, privacy labels, review notes, purchases |

## Commands

```bash
npm ci
npm run sync          # production site; writes www/site.js, copies to ios/
npm run sync:test     # TEST site (https://test.webresume.live)
WR_HOST=http://192.168.1.50:3000 npm run sync   # a dev server on the LAN
npm test              # config contract with the site
```

On a Mac: `npm run sync`, then open `ios/App/App.xcodeproj` in Xcode, pick a simulator, Run.

## How the site and the app talk

- The site detects the app by the User-Agent token (webresume `src/lib/ios-app.ts`) and hides web
  purchases, Google sign-in and the ad tag; see webresume `docs/ios-app.md`.
- Capacitor injects `window.Capacitor.Plugins` into the site's pages; the site calls `Filesystem`,
  `Share`, `Haptics` (and later `NativePurchases`) from `src/lib/ios-bridge.ts`. No npm package on the site.
- Offline copies: `Library/NoCloud/offline/index.json` + `<id>.html`, written by the site, read here.
- Photo picker: the site's `<input type=file accept=image/*>` opens the system picker by itself;
  `NSCameraUsageDescription` makes "Take Photo" possible.

## Push (code ready, off)

`@capacitor/push-notifications` is installed and the AppDelegate forwards Apple's token. Nothing asks
for permission or registers. To turn it on (needs the Apple account):
1. Apple Developer → Keys → an APNs key (.p8, Key ID, Team ID) → our secret store.
2. Xcode → Signing & Capabilities → Push Notifications (adds `aps-environment`).
3. Site: after a meaningful moment (first message from a recruiter, not at launch), call
   `PushNotifications.requestPermissions()` then `register()`, POST the token to a new
   `/api/push/devices` (user id, token, environment), and send from the server with the APNs key
   (HTTP/2, token auth). Uses: new message on the public page, interview reminder, job follow-up.

## In-app purchase (next)

`@capgo/native-purchases` 9.0.1 (StoreKit 2) is installed. The server lane is in webresume
(`docs/apple-billing.md`, flag `IOS_BILLING`, off). The purchase sheet in the site is the next step.

## Not verified

- Nothing here has been compiled: no Mac, and the macOS CI run waits for a cost check. The Swift files
  were written against Capacitor 9.2.0's sources, but not even syntax-checked (a local Swift toolchain
  run was blocked on this machine).
- To check on the first simulator run: the status-bar colour on dark pages (SwiftUI may not ask our
  controller for the bar style), the keyboard over form fields, sign-out through auth.webresume.live,
  the offline page in airplane mode.
