/* Counts visits without cookies: page, link followed to get here and screen size. */
(()=>{
 if(!/github\.io$/.test(location.hostname))return;
 const u=(p,x)=>'https://camisal.goatcounter.com/count?'+new URLSearchParams({p,t:document.title,s:[screen.width,screen.height,devicePixelRatio||1].join(','),rnd:Math.random().toString(36).slice(2),...x});
 const page=location.pathname.replace(/index\.html$/,''),send=url=>{try{if(navigator.sendBeacon&&navigator.sendBeacon(url))return}catch{}new Image().src=url};
 const from=document.referrer&&new URL(document.referrer).host!==location.host?document.referrer:'';
 new Image().src=u(page,{r:from});
 addEventListener('visit',e=>send(u(e.detail,{e:'true'})));
 addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  const n={'wa.me':'WhatsApp','t.me':'Telegram','www.instagram.com':'Instagram'}[a.host];if(n)send(u('Click: '+n,{e:'true'}))});
})();
