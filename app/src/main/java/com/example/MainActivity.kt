package com.example

import android.annotation.SuppressLint
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.net.Uri
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner

class MainActivity : ComponentActivity() {
  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    setContent {
      PitwallWebApp()
    }
  }
}

@SuppressLint("SetJavaScriptEnabled")
@Composable
fun PitwallWebApp() {
  val context = LocalContext.current
  val lifecycleOwner = LocalLifecycleOwner.current
  var webViewRef by remember { mutableStateOf<WebView?>(null) }
  var webViewCanGoBack by remember { mutableStateOf(false) }
  var jsCanGoBack by remember { mutableStateOf(false) }
  var fileChooserCallback by remember { mutableStateOf<ValueCallback<Array<Uri>>?>(null) }
  var pendingBackupJson by remember { mutableStateOf<String?>(null) }

  val openFileLauncher = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.OpenDocument()
  ) { uri ->
    fileChooserCallback?.onReceiveValue(if (uri != null) arrayOf(uri) else null)
    fileChooserCallback = null
  }

  val createBackupLauncher = rememberLauncherForActivityResult(
    contract = ActivityResultContracts.CreateDocument("application/json")
  ) { uri ->
    val jsonData = pendingBackupJson
    pendingBackupJson = null
    if (uri != null && jsonData != null) {
      val savedOk = runCatching {
        context.contentResolver.openOutputStream(uri)?.use { stream ->
          stream.write(jsonData.toByteArray(Charsets.UTF_8))
        }
      }.isSuccess
      webViewRef?.evaluateJavascript(
        "window.onNativeBackupSaved && window.onNativeBackupSaved($savedOk)",
        null
      )
    }
  }

  DisposableEffect(lifecycleOwner, webViewRef) {
    val observer = LifecycleEventObserver { _, event ->
      val wv = webViewRef ?: return@LifecycleEventObserver
      when (event) {
        Lifecycle.Event.ON_PAUSE,
        Lifecycle.Event.ON_STOP -> {
          wv.evaluateJavascript(
            "window.__pitwallPauseAudio && window.__pitwallPauseAudio()",
            null
          )
          wv.onPause()
        }
        Lifecycle.Event.ON_RESUME -> {
          wv.onResume()
          wv.evaluateJavascript(
            "window.__pitwallResumeAudio && window.__pitwallResumeAudio()",
            null
          )
        }
        else -> Unit
      }
    }
    lifecycleOwner.lifecycle.addObserver(observer)
    onDispose {
      lifecycleOwner.lifecycle.removeObserver(observer)
    }
  }

  BackHandler(enabled = jsCanGoBack || webViewCanGoBack) {
    val wv = webViewRef ?: return@BackHandler
    if (jsCanGoBack) {
      wv.evaluateJavascript("window.__pitwallHandleBack && window.__pitwallHandleBack()") { result ->
        if (result != "true" && wv.canGoBack()) {
          wv.goBack()
        }
      }
    } else if (wv.canGoBack()) {
      wv.goBack()
    }
  }

  Box(
    modifier = Modifier
      .fillMaxSize()
      .background(Color(0xFF11151D))
      .windowInsetsPadding(WindowInsets.safeDrawing)
  ) {
    AndroidView(
      modifier = Modifier.fillMaxSize(),
      factory = { ctx ->
        WebView(ctx).apply {
          layoutParams = ViewGroup.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
          )
          settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = true
            allowContentAccess = true
            mediaPlaybackRequiresUserGesture = false
            cacheMode = WebSettings.LOAD_DEFAULT
          }
          addJavascriptInterface(
            object {
              @JavascriptInterface
              fun copyToClipboard(text: String) {
                val clipboard = ctx.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                clipboard?.setPrimaryClip(ClipData.newPlainText("PITWALL 26 Backup", text))
              }

              @JavascriptInterface
              fun saveBackupJson(filename: String, json: String) {
                post {
                  pendingBackupJson = json
                  createBackupLauncher.launch(filename.ifBlank { "pitwall26_backup.json" })
                }
              }

              @JavascriptInterface
              fun setCanGoBack(enabled: Boolean) {
                post {
                  jsCanGoBack = enabled
                }
              }
            },
            "PitwallNative"
          )
          webChromeClient = object : WebChromeClient() {
            override fun onShowFileChooser(
              webView: WebView?,
              filePathCallback: ValueCallback<Array<Uri>>?,
              fileChooserParams: FileChooserParams?
            ): Boolean {
              fileChooserCallback?.onReceiveValue(null)
              fileChooserCallback = filePathCallback
              openFileLauncher.launch(arrayOf("application/json", "text/plain", "*/*"))
              return true
            }
          }
          webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
              webViewCanGoBack = view?.canGoBack() == true
            }

            override fun doUpdateVisitedHistory(view: WebView?, url: String?, isReload: Boolean) {
              super.doUpdateVisitedHistory(view, url, isReload)
              webViewCanGoBack = view?.canGoBack() == true
            }
          }
          loadUrl("file:///android_asset/index.html")
          webViewRef = this
        }
      },
      update = { view ->
        webViewCanGoBack = view.canGoBack()
      }
    )
  }
}
