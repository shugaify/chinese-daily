package com.othman.xuehanyu;

import android.Manifest;
import android.content.res.AssetManager;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import org.json.JSONObject;
import org.vosk.Model;
import org.vosk.Recognizer;
import org.vosk.android.RecognitionListener;
import org.vosk.android.SpeechService;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;

/** التعرّف على الكلام الصيني داخل الجوال بدون إنترنت (Vosk) — يعمل في الصين بدون VPN */
@CapacitorPlugin(name = "VoskSR", permissions = { @Permission(strings = { Manifest.permission.RECORD_AUDIO }, alias = "mic") })
public class VoskPlugin extends Plugin {
    private static final String ASSET_DIR = "model-cn";
    private static final String VERSION = "small-cn-0.22";
    private Model model;
    private SpeechService service;
    private PluginCall pending;
    private final StringBuilder heard = new StringBuilder();

    @PluginMethod
    public void available(PluginCall call) {
        boolean ok;
        try { String[] l = getContext().getAssets().list(ASSET_DIR); ok = l != null && l.length > 0; } catch (Exception e) { ok = false; }
        JSObject r = new JSObject(); r.put("available", ok); call.resolve(r);
    }

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("mic") != PermissionState.GRANTED) { requestPermissionForAlias("mic", call, "micCallback"); return; }
        begin(call);
    }

    @PermissionCallback
    private void micCallback(PluginCall call) {
        if (getPermissionState("mic") == PermissionState.GRANTED) begin(call); else call.reject("not-allowed");
    }

    private void begin(PluginCall call) {
        stopService();
        pending = call; heard.setLength(0);
        new Thread(() -> {
            try {
                if (model == null) model = new Model(ensureModel());
                Recognizer rec = new Recognizer(model, 16000.0f);
                service = new SpeechService(rec, 16000.0f);
                service.startListening(listener, 7000);
            } catch (Exception e) { finish(null, "engine: " + e.getMessage()); }
        }).start();
    }

    private final RecognitionListener listener = new RecognitionListener() {
        @Override public void onPartialResult(String h) {
            String t = field(h, "partial"); if (t.isEmpty()) return;
            JSObject d = new JSObject(); d.put("text", heard + t); notifyListeners("partial", d);
        }
        @Override public void onResult(String h) {
            String t = field(h, "text"); if (!t.isEmpty()) { heard.append(t); finish(heard.toString(), null); }
        }
        @Override public void onFinalResult(String h) {
            String t = field(h, "text"); if (!t.isEmpty()) heard.append(t);
            finish(heard.toString(), heard.length() == 0 ? "no-speech" : null);
        }
        @Override public void onError(Exception e) { finish(null, String.valueOf(e.getMessage())); }
        @Override public void onTimeout() { finish(heard.toString(), heard.length() == 0 ? "no-speech" : null); }
    };

    @PluginMethod
    public void stop(PluginCall call) {
        if (service != null) { try { service.stop(); } catch (Exception ignored) {} }
        call.resolve();
    }

    private synchronized void finish(String text, String err) {
        PluginCall c = pending; pending = null;
        stopService();
        if (c == null) return;
        if (err != null) { c.reject(err); return; }
        JSObject r = new JSObject(); r.put("text", text == null ? "" : text.replace(" ", "")); c.resolve(r);
    }

    private void stopService() {
        if (service != null) { try { service.stop(); service.shutdown(); } catch (Exception ignored) {} service = null; }
    }

    private static String field(String json, String key) {
        try { return new JSONObject(json).optString(key, "").replace(" ", "").trim(); } catch (Exception e) { return ""; }
    }

    private String ensureModel() throws Exception {
        File dir = new File(getContext().getFilesDir(), "vosk-" + VERSION);
        File done = new File(dir, ".ok");
        if (!done.exists()) { copyAssets(getContext().getAssets(), ASSET_DIR, dir); done.createNewFile(); }
        return dir.getAbsolutePath();
    }

    private static void copyAssets(AssetManager am, String path, File out) throws Exception {
        String[] list = am.list(path);
        if (list == null || list.length == 0) {
            out.getParentFile().mkdirs();
            try (InputStream in = am.open(path); OutputStream os = new FileOutputStream(out)) {
                byte[] b = new byte[65536]; int n; while ((n = in.read(b)) > 0) os.write(b, 0, n);
            }
            return;
        }
        out.mkdirs();
        for (String f : list) copyAssets(am, path + "/" + f, new File(out, f));
    }
}
