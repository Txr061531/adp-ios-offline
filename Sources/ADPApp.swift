import SwiftUI
import WebKit

@main
struct ADPApp: App {
    var body: some Scene {
        WindowGroup {
            ContentView().ignoresSafeArea()
        }
    }
}

struct ContentView: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let conf = WKWebViewConfiguration()
        conf.allowsInlineMediaPlayback = true
        let web = WKWebView(frame: .zero, configuration: conf)
        web.uiDelegate = context.coordinator
        web.allowsBackForwardNavigationGestures = false
        if let dir = Bundle.main.url(forResource: "www", withExtension: nil),
           let idx = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "www") {
            web.loadFileURL(idx, allowingReadAccessTo: dir)
        }
        return web
    }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
    func makeCoordinator() -> Coordinator { Coordinator() }

    final class Coordinator: NSObject, WKUIDelegate {
        @available(iOS 15.0, *)
        func webView(_ webView: WKWebView,
                     requestMediaCapturePermissionFor origin: WKSecurityOrigin,
                     initiatedByFrame frame: WKFrameInfo,
                     type: WKMediaCaptureType,
                     decisionHandler: @escaping (WKPermissionDecision) -> Void) {
            decisionHandler(.grant)
        }
    }
}
