package com.adam.outgrow;
import android.app.Activity; import android.os.Bundle; import android.view.*; import android.webkit.*;
/** Outgrow in a full screen web view. Everything is inside the app: no network permission, saves stay on the phone. */
public class Main extends Activity {
  private WebView w;
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b); getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if ((getApplicationInfo().flags & 2) != 0) WebView.setWebContentsDebuggingEnabled(true); w = new WebView(this); WebSettings s = w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setMediaPlaybackRequiresUserGesture(false); s.setAllowFileAccess(false);
    w.setBackgroundColor(0xff10191b); w.setOverScrollMode(View.OVER_SCROLL_NEVER); w.addJavascriptInterface(new Object() { @JavascriptInterface public int version() { return 1; } }, "Shell");
    w.setWebViewClient(new WebViewClient() { @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return serve(r.getUrl()); } @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) { return !"outgrow.app.local".equals(r.getUrl().getHost()); } }); setContentView(w); boolean test = (getApplicationInfo().flags & 2) != 0; w.loadUrl("https://outgrow.app.local/index.html" + (test ? "?test&quiet" : "")); full();
    if (test) { setShowWhenLocked(true); setTurnScreenOn(true); WindowManager.LayoutParams a = getWindow().getAttributes(); a.screenBrightness = 0.01f; getWindow().setAttributes(a); } // test build only: silent, dim, over the lock screen
    if (android.os.Build.VERSION.SDK_INT >= 33) getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::back);
  }
  /** Every file comes from inside the app; anything else is a 404, so nothing ever reaches the network. */
  private WebResourceResponse serve(android.net.Uri u) {
    String p = u.getPath(), x = p.substring(p.lastIndexOf(46) + 1); String m = x.equals("html") ? "text/html" : x.equals("js") ? "text/javascript" : x.equals("webp") ? "image/webp" : x.equals("woff2") ? "font/woff2" : x.equals("ogg") ? "audio/ogg" : "application/octet-stream";
    try { return new WebResourceResponse(m, x.equals("html") || x.equals("js") ? "utf-8" : null, getAssets().open(p.substring(1))); } catch (java.io.IOException e) { return new WebResourceResponse("text/plain", "utf-8", 404, "Missing", new java.util.HashMap<>(), new java.io.ByteArrayInputStream(new byte[0])); }
  }
  private void back() { w.evaluateJavascript("window.onBack&&window.onBack()", r -> { if (!"true".equals(r)) moveTaskToBack(true); }); }
  @Override public void onBackPressed() { back(); }
  private void full() { if (android.os.Build.VERSION.SDK_INT >= 30) { getWindow().setDecorFitsSystemWindows(false); WindowInsetsController c = getWindow().getInsetsController(); if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); } } }
  @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) full(); }
  @Override protected void onPause() { super.onPause(); w.onPause(); } @Override protected void onResume() { super.onResume(); w.onResume(); }
}
