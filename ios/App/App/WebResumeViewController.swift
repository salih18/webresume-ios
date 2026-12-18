import UIKit
import WebKit
import Capacitor

/// The one screen of the app: Capacitor's web view on webresume.live plus the bits
/// that make it feel like an iPhone app rather than a browser tab.
final class WebResumeViewController: CAPBridgeViewController {
    private var themeObservation: NSKeyValueObservation?
    private var navigationFilter: NavigationFilter?

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        guard let webView, let bridge = bridge as? CapacitorBridge else { return }

        // The offline page only when the network is the problem (see NavigationFilter).
        let filter = NavigationFilter(inner: bridge.webViewDelegationHandler)
        navigationFilter = filter
        webView.navigationDelegate = filter

        // Swipe from the left edge = back, like Safari.
        webView.allowsBackForwardNavigationGestures = true
        // Résumé pages are A4; let people pinch to read the small print.
        webView.scrollView.bouncesZoom = true
        // No pull-to-refresh: saving in the editor is manual, and a stray pull
        // would throw away unsaved edits.

        // Paint the strip behind the status bar in the page's own theme-color
        // (the site sets one per screen), so the app has no white band on top.
        themeObservation = webView.observe(\.themeColor, options: [.initial, .new]) { [weak self] webView, _ in
            DispatchQueue.main.async { self?.applyTheme(webView.themeColor) }
        }
    }

    private func applyTheme(_ color: UIColor?) {
        let color = color ?? UIColor(red: 0xEF / 255, green: 0xEC / 255, blue: 0xE3 / 255, alpha: 1)
        // Our view is the web view; the strip under the status bar belongs to the
        // SwiftUI hosts above it, so paint every parent and the window.
        var host: UIViewController? = self
        while let current = host {
            current.view.backgroundColor = color
            host = current.parent
        }
        view.window?.backgroundColor = color
        var white: CGFloat = 0
        color.getWhite(&white, alpha: nil)
        setStatusBarStyle(white < 0.5 ? .lightContent : .darkContent)
        // To check on a simulator: whether SwiftUI's host asks us for the style.
        view.window?.rootViewController?.setNeedsStatusBarAppearanceUpdate()
    }

    // iPhone app, portrait only: the editor and the A4 pages are built for it.
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .portrait }
}
