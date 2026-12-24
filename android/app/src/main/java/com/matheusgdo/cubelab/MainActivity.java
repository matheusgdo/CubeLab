package com.matheusgdo.cubelab;

import android.app.*;
import android.content.*;
import android.net.Uri;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;
import org.json.JSONTokener;
import org.json.JSONObject;

public final class MainActivity extends Activity {
    private static final String BASE="https://appassets.androidplatform.net/", PAGE=BASE+"index.html";
    private WebView web;
    private final ExecutorService worker=Executors.newSingleThreadExecutor();
    private static final int SAVE=11, OPEN=12;
    private String pending;

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        web=new WebView(this);
        web.setBackgroundColor(0xff090914);
        android.widget.FrameLayout root=new android.widget.FrameLayout(this);
        root.setBackgroundColor(0xff090914);
        root.addView(web);
        if(android.os.Build.VERSION.SDK_INT>=30){
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v,w)->{
                // Transient bars overlay the canvas. Only the cutout and keyboard need space.
                android.graphics.Insets i=w.getInsets(WindowInsets.Type.displayCutout()
                        |WindowInsets.Type.ime()|WindowInsets.Type.captionBar());
                v.setPadding(i.left,i.top,i.right,i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        setContentView(root);
        immersive();
        WebSettings s=web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setBlockNetworkLoads(true);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onJsPrompt(WebView v,String url,String message,String defaultValue,JsPromptResult result){
                if(!PAGE.equals(url))return false;
                result.confirm("");
                v.post(()->{
                    if("cubelab:export".equals(message))exportProgress();
                    if("cubelab:import".equals(message))pick(OPEN);
                    if("cubelab:restart".equals(message))recreate();
                });
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient(){
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                return new WebResourceResponse("text/plain","utf-8",new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
                return true;
            }
        });
        try { web.loadDataWithBaseURL(PAGE,read(getAssets().open("index.html")),"text/html","UTF-8",PAGE); }
        catch(IOException e){ toast("Erro ao abrir o CubeLab."); }
    }
    private static String read(InputStream stream) throws IOException {
        if(stream==null)throw new IOException();
        try(InputStream in=stream; ByteArrayOutputStream out=new ByteArrayOutputStream()){
            byte[] bytes=new byte[8192];
            for(int n;(n=in.read(bytes))!=-1;){
                if(out.size()+n>4194304)throw new IOException();
                out.write(bytes,0,n);
            }
            return out.toString("UTF-8");
        }
    }
    private void toast(String msg){Toast.makeText(this,msg,Toast.LENGTH_LONG).show();}
    private void exportProgress(){
        web.evaluateJavascript("cubeBackup()",value->{
            try {
                Object result=new JSONTokener(value).nextValue();
                if(!(result instanceof String))throw new IOException();
                pending=(String) result;
                pick(SAVE);
            }catch(Exception e){toast("Não foi possível preparar a cópia.");}
        });
    }
    private void pick(int code){
        Intent i=new Intent(code==SAVE?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE).setType(code==SAVE?"application/json":"*/*");
        if(code==SAVE)i.putExtra(Intent.EXTRA_TITLE,"CubeLab-"+System.currentTimeMillis()+".json");
        try{startActivityForResult(i,code);}catch(ActivityNotFoundException e){toast("Seletor de arquivos indisponível.");}
    }
    @Override protected void onActivityResult(int code,int result,Intent data){
        super.onActivityResult(code,result,data);
        final String copy=pending; pending=null;
        if(result!=RESULT_OK||data==null||data.getData()==null)return;
        Uri uri=data.getData();
        if(!"content".equals(uri.getScheme()))return;
        worker.execute(()->{
            try{
                if(code==SAVE&&copy!=null){
                    try(OutputStream out=getContentResolver().openOutputStream(uri,"wt")){out.write(copy.getBytes("UTF-8"));}
                    runOnUiThread(()->toast("Cópia salva."));
                }else if(code==OPEN){
                    String encoded=JSONObject.quote(read(getContentResolver().openInputStream(uri)));
                    runOnUiThread(()->{if(!isDestroyed())web.evaluateJavascript("cubeRestore("+encoded+")",null);});
                }else throw new IOException();
            }catch(Exception e){runOnUiThread(()->toast("Falha no arquivo. Tente novamente com um JSON de até 4 MB."));}
        });
    }
    @Override public void onBackPressed(){
        web.evaluateJavascript("(function(){const a=document.querySelectorAll('dialog[open]');if(!a.length)return false;const d=a[a.length-1];const b=d.querySelector('button.square');if(b)b.click();else d.close();return true})()",r->{
            if(!"true".equals(r))moveTaskToBack(true);
        });
    }
    @SuppressWarnings("deprecation")
    private void immersive(){
        if(android.os.Build.VERSION.SDK_INT>=30){
            WindowInsetsController controller=getWindow().getInsetsController();
            if(controller==null)return;
            controller.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            controller.hide(WindowInsets.Type.statusBars()|WindowInsets.Type.navigationBars());
        }else{
            getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY|View.SYSTEM_UI_FLAG_HIDE_NAVIGATION|
                View.SYSTEM_UI_FLAG_FULLSCREEN|View.SYSTEM_UI_FLAG_LAYOUT_STABLE|
                View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN);
        }
    }
    @Override public void onWindowFocusChanged(boolean focused){
        super.onWindowFocusChanged(focused);
        if(focused)immersive();
    }
    @Override public void onConfigurationChanged(android.content.res.Configuration config){
        super.onConfigurationChanged(config);
        web.post(this::immersive);
    }
    @Override protected void onPause(){web.onPause();super.onPause();}
    @Override protected void onResume(){super.onResume();web.onResume();web.post(this::immersive);}
    @Override protected void onDestroy(){worker.shutdown();web.destroy();super.onDestroy();}
}
