import WebKit
import Capacitor

/// Sits in front of Capacitor's navigation delegate and forwards everything to it,
/// except load failures that are not about the network. Capacitor shows the offline
/// page (server.errorPath) on *any* failure, including a link tapped twice
/// (NSURLErrorCancelled) or a response WebKit hands elsewhere ("frame load interrupted").
/// Those must leave the person where they are.
final class NavigationFilter: NSObject, WKNavigationDelegate {
    private weak var inner: WebViewDelegationHandler?

    init(inner: WebViewDelegationHandler) {
        self.inner = inner
    }

    static func isOffline(_ error: Error) -> Bool {
        let e = error as NSError
        guard e.domain == NSURLErrorDomain else { return false }
        return [
            NSURLErrorNotConnectedToInternet,
            NSURLErrorNetworkConnectionLost,
            NSURLErrorTimedOut,
            NSURLErrorCannotFindHost,
            NSURLErrorCannotConnectToHost,
            NSURLErrorDNSLookupFailed,
            NSURLErrorDataNotAllowed,
            NSURLErrorInternationalRoamingOff,
            NSURLErrorCallIsActive,
        ].contains(e.code)
    }

    func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
        if Self.isOffline(error) { inner?.webView(webView, didFail: navigation, withError: error) }
    }

    func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
        if Self.isOffline(error) { inner?.webView(webView, didFailProvisionalNavigation: navigation, withError: error) }
    }

    // Everything else goes to Capacitor untouched.
    override func responds(to aSelector: Selector!) -> Bool {
        super.responds(to: aSelector) || (inner?.responds(to: aSelector) ?? false)
    }

    override func forwardingTarget(for aSelector: Selector!) -> Any? {
        inner
    }
}
