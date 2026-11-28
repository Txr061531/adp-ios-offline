import SwiftUI
import WebKit
import UniformTypeIdentifiers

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
        func webView(_ webView: WKWebView,
                     runOpenPanelWith parameters: WKOpenPanelParameters,
                     initiatedByFrame frame: WKFrameInfo,
                     completionHandler: @escaping ([URL]?) -> Void) {
            var finished = false
            let picker = MultiImagePicker { urls in
                if !finished { finished = true; completionHandler(urls) }
            }
            topViewController()?.present(picker, animated: true)
        }
        private func topViewController() -> UIViewController? {
            let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
            let window = scenes.flatMap { $0.windows }.first { $0.isKeyWindow }
            var vc = window?.rootViewController
            while let p = vc?.presentedViewController { vc = p }
            return vc
        }
    }
}

/// 多选图片/截图，交给网页的 <input type=file>
final class MultiImagePicker: UIDocumentPickerViewController, UIDocumentPickerDelegate {
    private let onPick: ([URL]?) -> Void
    init(onPick: @escaping ([URL]?) -> Void) {
        self.onPick = onPick
        super.init(documentTypes: ["public.image"], in: .import)
        self.delegate = self
        self.allowsMultipleSelection = true
    }
    required init?(coder: NSCoder) { fatalError("init(coder:) has not been implemented") }
    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) { onPick(urls) }
    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) { onPick(nil) }
}
