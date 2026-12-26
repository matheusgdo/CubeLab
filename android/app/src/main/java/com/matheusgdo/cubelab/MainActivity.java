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

import org.json.JSONObject;

public final class MainActivity extends Activity {
    private static final String BASE="https://appassets.androidplatform.net/", PAGE=BASE+"index.html";
    private WebView web;
    private static final String CLOUD="gkavcpiberiwixcqhyec.supabase.co";
    private boolean pageReady;
    private String oauthReturn;
    private void handleRedirect(Intent intent){
        Uri u=intent.getData();
        if(u==null||!"com.matheusgdo.cubelab.preview".equals(u.getScheme())||
           !"login-callback".equals(u.getEncodedAuthority())||!"/".equals(u.getPath())||u.toString().length()>4096)return;
        oauthReturn=u.toString();
        intent.setData(null);
        deliverRedirect();
    }
    private void deliverRedirect(){
        if(!pageReady||oauthReturn==null)return;
        String value=oauthReturn;oauthReturn=null;
        web.evaluateJavascript("window.cubeLoginReturn("+JSONObject.quote(value)+")",null);
    }
    @Override protected void onNewIntent(Intent intent){
        super.onNewIntent(intent);
        handleRedirect(intent);
    }
    private void browser(String raw){
        if(raw==null||raw.length()>8192)throw new IllegalArgumentException();
        Uri u=Uri.parse(raw);
        if(!"https".equals(u.getScheme())||!CLOUD.equals(u.getEncodedAuthority())
           ||!"/auth/v1/authorize".equals(u.getEncodedPath())||u.getFragment()!=null
           ||!"google".equals(u.getQueryParameter("provider"))||u.getQueryParameters("provider").size()!=1
           ||!"s256".equals(u.getQueryParameter("code_challenge_method"))||u.getQueryParameter("code_challenge")==null
           ||u.getQueryParameters("redirect_to").size()!=1
           ||!"com.matheusgdo.cubelab.preview://login-callback/".equals(u.getQueryParameter("redirect_to"))){
            toast("Endereço de login inválido. Tente novamente.");return;
        }
        try{startActivity(new Intent(Intent.ACTION_VIEW,u).addCategory(Intent.CATEGORY_BROWSABLE));}
        catch(ActivityNotFoundException e){toast("Nenhum navegador instalado.");}
    }
    private final ExecutorService worker=Executors.newSingleThreadExecutor();
    private static final int SAVE=11, OPEN=12;
    private String pending;
    private static final int PHOTO=13;
    private ValueCallback<Uri[]> selectedPhoto;
    private void finishPhoto(Uri uri){
        ValueCallback<Uri[]> callback=selectedPhoto;
        selectedPhoto=null;
        if(callback!=null)callback.onReceiveValue(uri==null?null:new Uri[]{uri});
    }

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
        s.setBlockNetworkLoads(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebChromeClient(new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback,FileChooserParams params){
                if(!PAGE.equals(view.getUrl()))return false;
                finishPhoto(null);
                selectedPhoto=callback;
                Intent i=new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("image/*").putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"image/jpeg","image/png","image/webp"});
                try{startActivityForResult(i,PHOTO);}
                catch(ActivityNotFoundException e){finishPhoto(null);toast("Seletor de fotos indisponível.");}
                return true;
            }
        });
        web.setWebViewClient(new WebViewClient(){
            @Override public void onPageFinished(WebView v,String url){
                if(pageReady||!PAGE.equals(url)||!PAGE.equals(v.getUrl()))return;
                WebMessagePort[] ports=v.createWebMessageChannel();
                bridge=ports[0];
                bridge.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){
                    @Override public void onMessage(WebMessagePort port,WebMessage message){
                        if(port==bridge&&PAGE.equals(v.getUrl()))command(message.getData());
                    }
                });
                v.postWebMessage(new WebMessage("CubeLab.Android.1",new WebMessagePort[]{ports[1]}),
                    Uri.parse("https://appassets.androidplatform.net"));
                pageReady=true;
                deliverRedirect();
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                Uri u=r.getUrl();
                if(r.isForMainFrame()&&PAGE.equals(u.toString())&&"GET".equals(r.getMethod())){
                    try{return new WebResourceResponse("text/html","UTF-8",getAssets().open("index.html"));}
                    catch(IOException e){v.post(()->toast("Erro ao abrir o CubeLab."));}
                }
                if("https".equals(u.getScheme())&&!r.isForMainFrame()){
                    String path=u.getEncodedPath();
                    if(CLOUD.equals(u.getEncodedAuthority())&&path!=null&&
                        (path.startsWith("/auth/v1/")||path.equals("/rest/v1/rpc/cubelab_delete_self")||path.matches("/rest/v1/cubelab_(profiles|progress|attempts|days)")))return null;
                    if(u.getHost()!=null&&u.getHost().matches("lh[0-9]+[.]googleusercontent[.]com")&&"GET".equals(r.getMethod()))return null;
                }
                return new WebResourceResponse("text/plain","utf-8",new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
                return true;
            }
        });
        handleRedirect(getIntent());
        web.loadUrl(PAGE);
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
    private void toast(String msg){
        if(isDestroyed())return;
        if(pageReady&&PAGE.equals(web.getUrl())){
            String kind="Cópia salva.".equals(msg)?"ok":"bad";
            web.evaluateJavascript("window.cubeNote("+JSONObject.quote(msg)+",'"+kind+"')",null);
        }else Toast.makeText(this,msg,Toast.LENGTH_LONG).show();
    }
    private WebMessagePort bridge;
    private void command(String raw){
        try{
            JSONObject request=new JSONObject(raw);
            String value=request.getString("value");
            switch(request.getString("op")){
                case "oauth": browser(value);break;
                case "export":
                    if(value.isEmpty()||value.getBytes("UTF-8").length>4194304)throw new IOException();
                    pending=value;
                    pick(SAVE);
                    break;
                case "import": pick(OPEN);break;
                case "restart": recreate();break;
            }
        }catch(Exception e){toast("Falha ao executar a ação no Android. Tente novamente.");}
    }
    private void pick(int code){
        Intent i=new Intent(code==SAVE?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT);
        i.addCategory(Intent.CATEGORY_OPENABLE).setType(code==SAVE?"application/json":"*/*");
        if(code==SAVE)i.putExtra(Intent.EXTRA_TITLE,"CubeLab-"+System.currentTimeMillis()+".json");
        try{startActivityForResult(i,code);}catch(ActivityNotFoundException e){pending=null;toast("Seletor de arquivos indisponível.");}
    }
    @Override protected void onActivityResult(int code,int result,Intent data){
        super.onActivityResult(code,result,data);
        if(code==PHOTO){
            Uri choice=result==RESULT_OK&&data!=null?data.getData():null;
            if(choice!=null&&!"content".equals(choice.getScheme()))choice=null;
            finishPhoto(choice);
            return;
        }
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
        web.evaluateJavascript("(function(){const ask=document.getElementById('cosmosAsk');if(ask&&ask.open){ask.close();return true}const a=document.querySelectorAll('dialog[open]');if(!a.length)return false;const d=a[a.length-1];const b=d.querySelector('button.square');if(b)b.click();else d.close();return true})()",r->{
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
    @Override protected void onDestroy(){finishPhoto(null);if(bridge!=null){bridge.close();bridge=null;}worker.shutdown();web.destroy();super.onDestroy();}
}
