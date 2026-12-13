(() => {
  'use strict';
  const id = 'G-0NBY2FL4K0', key = 'dep_analytics_consent_v1';
  // Browser-local test mode: never initialize Google tags for excluded visits.
  const testKey = 'dep_internal_test_v1';
  const testParam = new URLSearchParams(location.search).get('test');
  let testMode = testParam === '1', testSaved = false;
  try {
    if (testParam === '1') localStorage.setItem(testKey, '1');
    else if (testParam === '0') localStorage.removeItem(testKey);
    testMode = testParam === '1' || (testParam !== '0' && localStorage.getItem(testKey) === '1');
    testSaved = testMode && localStorage.getItem(testKey) === '1';
  } catch (_) {}
  // Remove only the control parameter, preserving the page, other parameters and hash.
  // If storage is unavailable, keep test=1 visible as a reminder.
  if ((testParam === '1' && testSaved) || testParam === '0') {
    try {
      const url = new URL(location.href);
      url.searchParams.delete('test');
      history.replaceState(history.state, '', url.pathname + url.search + url.hash);
    } catch (_) {}
  }
  if (testMode) {
    window['ga-disable-' + id] = true;
    window['ga-disable-AW-18579403481'] = true;
    function showTestNotice() {
      const notice = document.createElement('aside');
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#17324d;color:white;padding:8px 12px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px;font:14px/1.4 Arial,sans-serif;text-align:center';
      const msg = document.createElement('span');
      msg.textContent = testSaved ? 'MOD TEST • Trafic exclus din Analytics și Google Ads' : 'MOD TEST • Trafic exclus pe această pagină; browserul nu permite salvarea modului.';
      const exit = document.createElement('button');
      exit.type = 'button';
      exit.textContent = 'Ieși din modul test';
      exit.style.cssText = 'padding:5px 10px;border:1px solid white;border-radius:6px;background:white;color:#17324d;cursor:pointer;font:inherit';
      exit.addEventListener('click', () => {
        const url = new URL(location.href);
        url.searchParams.set('test', '0');
        location.assign(url.href);
      });
      notice.append(msg, exit);
      document.body.appendChild(notice);
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', showTestNotice, {once:true});
    else showTestNotice();
    return;
  }
  let loaded = false;
  const adsId = 'AW-18579403481', adsKey = 'dep_ads_consent_v1';
  let adsLoaded = false;
  function adsChoice(){try{return localStorage.getItem(adsKey);}catch(_){return null;}}
  function saveAds(v){try{localStorage.setItem(adsKey,v);}catch(_){}}
  function startAds(){
    if(adsLoaded)return;
    adsLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    if(!loaded)gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});
    gtag('set',{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:'https://depmedical.net/',page_title:'DEP Medical',page_referrer:''});
    gtag('config',adsId,{send_page_view:false,allow_enhanced_conversions:false,allow_ad_personalization_signals:false});
    if(!loaded){const t=document.createElement('script');t.async=true;t.src='https://www.googletagmanager.com/gtag/js?id='+adsId;document.head.appendChild(t);}
  }
  document.addEventListener('click',function(e){
    const a=e.target.closest?.('a[href^="tel:"]');
    if(!a||!adsLoaded||adsChoice()!=='yes')return;
    gtag('event','conversion',{send_to:'AW-18579403481/6UBwCLff_MIdENnlrJtF',page_location:'https://depmedical.net/',page_title:'DEP Medical',page_referrer:''});
  },true);
  function read() { try { return localStorage.getItem(key); } catch (_) { return null; } }
  function save(v) { try { localStorage.setItem(key, v); } catch (_) {} }
  function start() {
    if (loaded) return;
    loaded = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    gtag('consent',adsLoaded?'update':'default',{analytics_storage:'granted',ad_storage:adsLoaded?'granted':'denied',ad_user_data:adsLoaded?'granted':'denied',ad_personalization:'denied'});
    gtag('js',new Date());
    const safe = {page_location:'https://depmedical.net/',page_title:'DEP Medical',page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false,send_page_view:false};
    gtag('config',id,safe);
    gtag('event','page_view',{page_location:safe.page_location,page_title:safe.page_title,page_referrer:''});
    const s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; if(!adsLoaded)document.head.appendChild(s);
  }
  // Generic contact intent only; never read form values or send link URLs.
  function contactEvent(name) {
    if (!loaded || read() !== 'yes' || typeof window.gtag !== 'function') return;
    window.gtag('event', name, {send_to:id,page_location:'https://depmedical.net/',page_title:'DEP Medical',page_referrer:''});
  }
  document.addEventListener('click', function(e) {
    const a=e.target.closest?.('a[href]');
    if(a) {
      const href=a.getAttribute('href') || '';
      if(href.startsWith('tel:')) contactEvent('phone_click');
      else if(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) contactEvent('whatsapp_click');
    } else if(e.target.closest?.('button.request')) contactEvent('whatsapp_click');
  },true);
  document.addEventListener('submit',function(e){
    if(e.target.id==='formular') contactEvent('booking_start');
    else if(e.target.id==='ofertaForm') contactEvent('offer_start');
  },true);
  function init() {
    const panel = document.createElement('section');
    panel.setAttribute('aria-label','Preferințe cookie');
    panel.style.cssText='position:fixed;bottom:16px;left:16px;right:16px;max-width:480px;z-index:2147483646;background:white;color:#17324d;padding:18px;border:1px solid #087a9d;border-radius:12px;box-shadow:0 4px 20px #0003;font:15px/1.5 Arial,sans-serif';
    const msg = document.createElement('p'); msg.textContent='Cookie-uri statistice opționale: folosim Google Analytics pentru statistici generale de vizitare. Poți accepta sau refuza. Nu folosim această integrare pentru publicitate personalizată.'; panel.appendChild(msg);
    function button(label, fn) { const b=document.createElement('button'); b.type='button'; b.textContent=label; b.style.cssText='margin:10px 8px 0 0;padding:9px 14px;border:1px solid #087a9d;border-radius:6px;background:white;color:#075c78;cursor:pointer;font:inherit'; b.addEventListener('click',fn); return b; }
    panel.append(button('Accept statistici',()=>{save('yes');panel.hidden=adsChoice()!==null;start();}),button('Refuz statistici',()=>{save('no');panel.hidden=adsChoice()!==null;window['ga-disable-'+id]=true;if(loaded){gtag('consent','update',{analytics_storage:'denied'});location.reload();}}));
    const adsMsg=document.createElement('p'); adsMsg.style.marginTop='12px'; adsMsg.textContent='Cookie-uri de măsurare a reclamelor (opționale): Google Ads măsoară clicurile pe numărul de telefon. Nu activăm publicitatea personalizată și nu trimitem conținutul formularelor.';panel.appendChild(adsMsg);
    panel.append(button('Accept măsurarea reclamelor',()=>{saveAds('yes');startAds();panel.hidden=read()!==null;}),button('Refuz măsurarea reclamelor',()=>{saveAds('no');panel.hidden=read()!==null;if(adsLoaded){gtag('consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});location.reload();}}));
    const prefs=button('Preferințe cookie',()=>{panel.hidden=false;}); prefs.style.cssText+=';display:block;margin:12px auto;position:relative;';
    document.body.append(prefs,panel);
    const choice=read(); panel.hidden=(choice==='yes'||choice==='no')&&(adsChoice()==='yes'||adsChoice()==='no'); if(choice==='yes')start(); if(adsChoice()==='yes')startAds();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();