/** Injected before paint: manifest links, mobile meta, service worker registration. */
export const PWA_BOOTSTRAP = `(function(){
  var d=document,h=d.head;
  function link(rel,href,sizes){
    var l=d.createElement("link");
    l.rel=rel;l.href=href;
    if(sizes)l.sizes=sizes;
    h.appendChild(l);
  }
  function meta(name,content,extra){
    var m=d.createElement("meta");
    m.name=name;m.content=content;
    if(extra)for(var k in extra)m.setAttribute(k,extra[k]);
    h.appendChild(m);
  }
  link("manifest","/manifest.webmanifest");
  link("icon","/icon.svg","any");
  link("apple-touch-icon","/icon-192.png");
  meta("theme-color","#f5f0e6");
  meta("apple-mobile-web-app-capable","yes");
  meta("apple-mobile-web-app-status-bar-style","default");
  meta("apple-mobile-web-app-title","Solar Terms");
  meta("mobile-web-app-capable","yes");
  meta("application-name","Solar Terms");
  if("serviceWorker"in navigator){
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("/sw.js").catch(function(){});
    });
  }
})();`;
