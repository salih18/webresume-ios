import type { CapacitorConfig } from '@capacitor/cli';
import { readFileSync } from 'node:fs';

// Which site the app opens. Default: production. `WR_HOST=https://test.webresume.live npm run sync`
// builds a TEST app. A host only, no path: Capacitor treats a path as a prefix of "inside the app".
const host = new URL(process.env.WR_HOST ?? 'https://webresume.live');
if (host.protocol !== 'https:' && host.hostname !== 'localhost' && !/^192\.168\./.test(host.hostname)) {
  throw new Error(`WR_HOST must be https (got ${host.href})`);
}
const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as { version: string };
// Sign-in and sign-out pass through Keycloak; it must stay inside the app or the session is lost.
const authHost = host.hostname === 'webresume.live' ? 'auth.webresume.live' : `auth.${host.hostname.replace(/^test\./, '')}`;

const config: CapacitorConfig = {
  appId: 'live.webresume.app',
  appName: 'WebResume',
  webDir: 'www',
  // The site reads this token (src/lib/ios-app.ts in webresume): no web purchases, the share sheet
  // for PDFs, offline copies. Keep the name; bump the version with the app.
  appendUserAgent: `WebResumeiOS/${version}`,
  backgroundColor: '#EFECE3',
  server: {
    url: host.origin,
    cleartext: host.protocol === 'http:',
    allowNavigation: [authHost],
    // Shown when the site cannot load (no network): the résumés kept on the phone.
    errorPath: 'offline.html',
  },
  ios: {
    contentInset: 'never',
    limitsNavigationsToAppBoundDomains: false,
    preferredContentMode: 'mobile',
    webContentsDebuggingEnabled: process.env.WR_DEBUG === '1',
  },
  plugins: {
    SplashScreen: { launchShowDuration: 600, launchAutoHide: true, backgroundColor: '#EFECE3', showSpinner: false },
    // Off until the Apple account exists (APNs key). See README "Push".
    PushNotifications: { presentationOptions: ['badge', 'sound', 'alert'] },
    // The site finishes a purchase only after its server has checked it (webresume docs/apple-billing.md);
    // the plugin's default would close it on arrival.
    NativePurchases: { autoFinishTransactions: false },
  },
};

export default config;
