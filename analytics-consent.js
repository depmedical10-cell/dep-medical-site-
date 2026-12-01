(() => {
  'use strict';
  const id = 'G-0NBY2FL4K0', key = 'dep_analytics_consent_v1';
  let loaded = false;
  function read() { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function save(v) { try { localStorage.setItem(key, v); } catch (_) {} }
  function start() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    const safe = {page_location:'https://depmedical.net/',page_title:'DEP Medical',page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false};
    gtag('config',id,safe);
    gtag('event','page_view',{page_location:safe.page_location,page_title:safe.page_title,page_referrer:''});
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; document.head.appendChild(s);
  }
  function init() {
    const panel = document.createElement('section');
    panel.setAttribute('aria-label','Preferințe cookie');
    panel.style.cssText='position:fixed;bottom:16px;left:16px;right:16px;max-width:480px;z-index:2147483646;background:white;color:#17324d;padding:18px;border:1px solid #087a9d;border-radius:12px;box-shadow:0 4px 20px #0003;font:15px/1.5 Arial,sans-serif';
    const msg = document.createElement('p'); msg.textContent='Cookie-uri statistice opționale: folosim Google Analytics pentru statistici generale de vizitare. Poți accepta sau refuza. Nu folosim această integrare pentru publicitate personalizată.'; panel.appendChild(msg);
    function button(label, fn) { const b=document.createElement('button'); b.type='button'; b.textContent=label; b.style.cssText='margin:10px 8px 0 0;padding:9px 14px;border:1px solid #087a9d;border-radius:6px;background:white;color:#075c78;cursor:pointer;font:inherit'; b.addEventListener('click',fn); return b; }
    panel.append(button('Accept statistici',()=>{save('yes');panel.hidden=true;start();}),button('Refuz statistici',()=>{save('no');panel.hidden=true;window['ga-disable-'+id]=true;if(loaded){gtag('consent','update',{analytics_storage:'denied'});location.reload();}}));
    const prefs=button('Preferințe cookie',()=>{panel.hidden=false;}); prefs.style.cssText+=';display:block;margin:12px auto;position:relative;';
    document.body.append(prefs,panel);
    const choice=read(); panel.hidden=choice==='yes'||choice==='no'; if(choice==='yes')start();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();