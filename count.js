/* Counts visits in Cami's own form: page, button, network, clock's time zone and type of device. No cookies, no names. */
(()=>{
 const F='1FAIpQLSd3dARi8b1WTJQHPpxTSNyb8cvJcxC1uJ1EOXNpsN_9UjRiYQ',E='1442777581',q=new URLSearchParams(location.search),K='no-count';
 try{if(q.get('yo')==='1')localStorage.setItem(K,'1');if(q.get('yo')==='0')localStorage.removeItem(K);if(localStorage.getItem(K))return}catch{}
 if(!/github\.io$/.test(location.hostname)||navigator.webdriver)return;
 const page=location.pathname.replace(/index\.html$/,'').replace(/^\/|\/$/g,'')||'home';
 let from=(q.get('de')||'').toLowerCase().replace(/[^a-z]/g,'').slice(0,20);
 try{if(!from&&document.referrer){const h=new URL(document.referrer).host;if(h!==location.host)from=h.replace(/^(www|l|lm|m)\./,'').slice(0,40)}
  if(from)sessionStorage.setItem('de',from);else from=sessionStorage.getItem('de')||''}catch{}
 const zone=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{return''}})(),dev=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'phone':'computer';
 const send=act=>{const b=new URLSearchParams({['entry.'+E]:[page,act,from||'direct',zone,dev].join('|')}),u='https://docs.google.com/forms/d/e/'+F+'/formResponse';
  try{fetch(u,{method:'POST',mode:'no-cors',credentials:'omit',keepalive:true,body:b}).catch(()=>{})}catch{}};
 send('visit');
 addEventListener('visit',e=>send(String(e.detail).slice(0,40)));
 addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const n={'wa.me':'WhatsApp','t.me':'Telegram','www.instagram.com':'Instagram'}[a.host];if(n)send(n)});
})();
