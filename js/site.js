// names, menu, filter and booking form. Works without the 3D sky
(()=>{
const C=window.SITE||{},$=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],str=v=>typeof v==='string'?v.trim():'';
const name=str(C.agencyName)||'Your Agency',email=/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(str(C.email))?str(C.email):'',web=v=>/^https?:\/\//i.test(str(v))?str(v):'';
const booking=web(C.bookingUrl),endpoint=web(C.formEndpoint),site=web(C.siteUrl).replace(/\/+$/,'');
const fill=(r=document)=>{$$('[data-name]',r).forEach(e=>e.textContent=name);
$$('[data-email]',r).forEach(e=>{if(!email||$('a',e))return;const a=document.createElement('a');a.href='mailto:'+email;a.textContent=email;e.append(a);e.hidden=false});
$$('[data-address]',r).forEach(e=>{if(str(C.address)){e.textContent=str(C.address);e.hidden=false}});
// with a booking link, every "Book" button opens the calendar at once
if(booking)$$('a[href="book.html"]',r).forEach(a=>{a.href=booking;a.target='_blank';a.rel='noopener'})};fill();
document.title=document.title.replace(/ \| [^|]*$/,()=>' | '+name);
if(site&&!$('link[rel=canonical]')&&document.body.dataset.page!=='404'){const l=document.createElement('link'),f=location.pathname.split('/').pop();l.rel='canonical';l.href=site+'/'+(f==='index.html'?'':f);document.head.append(l)}
// phone or computer: start the right version, and change over cleanly when a tablet is turned
const H=document.documentElement,mq=matchMedia('(max-width:819.98px)'),home=document.body.dataset.page==='home',got={};
const script=f=>got[f]||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/'+f+'.js';s.onload=ok;s.onerror=()=>{delete got[f];s.remove();no()};document.body.append(s)});
const css=f=>{const l=$('link[href="css/'+f+'.css"]');if(l)return Promise.resolve(l.disabled=false);return new Promise(ok=>{const n=document.createElement('link');n.rel='stylesheet';n.href='css/'+f+'.css';n.onload=n.onerror=ok;document.head.append(n)})};
let phone=null,phoneOn=0,stopPhone=null;
const run=async p=>{try{
 if(p&&home){phone||=location.protocol==='file:'?(await script('phone-local'),window.PHONE):await import(new URL('js/phone.js',document.baseURI));if(mq.matches&&!phoneOn){phoneOn=1;stopPhone=phone.start($('.phone'))}}
 else if(p){if(window.LITE)LITE.start();else await script('lite')}
 else if(window.SKY)SKY.start();else await script('sky')
 }catch(e){if(!p||home)H.classList.add(p?'phone-still':'flat')}};
run(mq.matches);
const far=()=>Math.max(1,H.scrollHeight-innerHeight),seen={y:0,w:innerWidth,p:mq.matches};
addEventListener('scroll',()=>{if(innerWidth===seen.w)seen.y=scrollY/far()},{passive:true});addEventListener('resize',()=>{clearTimeout(seen.t);seen.t=setTimeout(()=>{if(mq.matches===seen.p)seen.w=innerWidth},300)});
let turn=0;
mq.addEventListener('change',async()=>{const me=++turn,p=mq.matches;if(home){await css(p?'phone':'site');if(me!==turn)return}
 // keep the same place on the page
 const y=seen.y,keep=home?null:document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('.item,.kind,section,form'),k=keep&&-keep.getBoundingClientRect().top/keep.offsetHeight;
 if(p)window.SKY?.stop();else{window.LITE?.stop();if(phoneOn){phoneOn=0;stopPhone?.()}}
 H.classList.toggle('ph',p);
 if(home){if(p&&!$('.phone')){const t=$('#phone-page');t.after(t.content.cloneNode(true));fill($('.phone'))}const o=$('link[href="css/'+(p?'site':'phone')+'.css"]');if(o)o.disabled=true}
 await run(p);if(me!==turn)return;
 const go=()=>{const to=home?y*far():keep?scrollY+keep.getBoundingClientRect().top+k*keep.offsetHeight:y*far();if(window.__l)window.__l.scrollTo(to,{immediate:true});else scrollTo(0,to)};go();
 // once more when the new layout has settled
 for(let i=0;i<2;i++)await new Promise(requestAnimationFrame);if(me===turn){go();seen.w=innerWidth;seen.p=p}});
// the call bar rests while the page's own button is in view
const bar=$('.callbar');
if(bar&&'IntersectionObserver'in window){const seen=new Set(),io=new IntersectionObserver(L=>{L.forEach(e=>seen[e.isIntersecting?'add':'delete'](e.target));bar.classList.toggle('rest',seen.size>0)},{rootMargin:'-60px 0px 0px'});$$('main .btn').forEach(b=>io.observe(b))}
// menu on small screens
const desk=$('.desk')||document,mb=$('.menu',desk),nav=$('nav',desk);
if(mb){const main=$('main',desk),foot=$('footer',desk),set=(o,back)=>{nav.classList.toggle('open',o);nav.classList.remove('up');mb.setAttribute('aria-expanded',o);H.style.overflow=o?'hidden':'';main.inert=foot.inert=o;if(back)mb.focus()},open=()=>nav.classList.contains('open');
 mb.onclick=()=>set(!open());addEventListener('keydown',e=>{if(e.key==='Escape'&&open())set(false,1)});nav.addEventListener('click',e=>{if(open()&&e.target.closest('a'))set(false)});mq.addEventListener('change',()=>{if(open())set(false);nav.classList.remove('up')});
 // on a phone the top line slides away while reading down, and comes back on the way up
 let ly=scrollY,acc=0;if(!home)addEventListener('scroll',()=>{const y=scrollY,d=y-ly;ly=y;if(!mq.matches||open())return;acc=d>0?Math.max(0,acc)+d:Math.min(0,acc)+d;if(y<60||acc<-36)nav.classList.remove('up');else if(acc>14&&y>90)nav.classList.add('up')},{passive:true});nav.addEventListener('focusin',()=>nav.classList.remove('up'))}
// filter on the work page
const fl=$$('.filter button');
if(fl.length){const items=$$('.item'),say=$('.count'),run=(k,anim)=>{const go=()=>{let n=0;items.forEach(i=>{const on=k==='all'||i.dataset.kind===k;i.hidden=!on;if(on){i.classList.toggle('flip',n%2===1);n++}});fl.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));say.textContent=k==='all'?'Showing 1 live client site and '+(n-1)+' concept sites':'Showing '+n+(n===1?' concept site':' concept sites')+' for '+fl.find(b=>b.dataset.k===k).textContent.toLowerCase()};
  if(anim&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(go);else go();dispatchEvent(new Event('resize'))};
 fl.forEach(b=>b.onclick=()=>{history.replaceState(null,'',b.dataset.k==='all'?location.pathname:'#'+b.dataset.k);run(b.dataset.k,1)});
 const h=location.hash.slice(1);if(fl.some(b=>b.dataset.k===h))run(h)}
// old and new comparison
$$('.cmp').forEach(c=>{const r=$('input',c),f=()=>{c.style.setProperty('--x',r.value+'%');r.setAttribute('aria-valuetext',r.value+' percent of the new site shown')};r.addEventListener('input',f);f()});
// booking form
const form=$('#book');if(!form)return;
const box=$('.fbody'),note=$('.note'),send=$('.send',form),zone=(()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch{return''}})();
if(zone)$('.zone').textContent='Times are in your time zone ('+zone.replace(/_/g,' ')+').';
if(booking){const d=$('.direct');d.hidden=false;const a=$('a',d);a.href=booking;a.target='_blank';a.rel='noopener';if(!email&&!endpoint)form.hidden=true;else $('.or',d).hidden=false}
const label=endpoint?'Send my request':email?'Open my email to send':'Send my request';send.textContent=label;
const rules={name:v=>v?'':'Write your name, so we know who to ask for.',email:v=>!v?'Write your email, so we can reply.':/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)?'':'This email does not look complete. It should look like name@example.com.',website:v=>!v||/^(https?:\/\/)?[^\s.\/]+(\.[^\s.\/]+)+(\/\S*)?$/i.test(v)?'':'This address does not look right. Write it like yoursite.com, or leave it empty.',sells:v=>v?'':'Choose the one that fits best.',day:v=>v?'':'Choose a day.',time:v=>v?'':'Choose a time of day.'};
const val=n=>{const f=form.elements[n];return str(f.value)};
const show=(n,m)=>{const e=$('#e-'+n),g=$('[data-f='+n+']');e.textContent=m;e.hidden=!m;g.classList.toggle('bad',!!m);$$('input,select',g).forEach(i=>m?i.setAttribute('aria-invalid','true'):i.removeAttribute('aria-invalid'))};
const check=n=>{const m=rules[n](val(n));show(n,m);return!m};let tried=0;
form.addEventListener('focusout',e=>{const n=e.target.name;if(rules[n]&&val(n)&&e.target.type!=='radio')check(n)});
const again=e=>{const n=e.target.name;if(rules[n]&&!$('#e-'+n).hidden)check(n)};form.addEventListener('input',again);form.addEventListener('change',again);
const tell=(kind,html)=>{note.className='note '+kind;note.innerHTML=html;note.hidden=false;note.focus({preventScroll:true});note.scrollIntoView({block:'nearest'})};
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let busy=0;
form.addEventListener('submit',async ev=>{ev.preventDefault();if(busy)return;note.hidden=true;
 const bad=Object.keys(rules).filter(n=>!check(n));if(bad.length){const f=form.elements[bad[0]];(f.length&&!f.options?f[0]:f).focus();return}
 const d={name:val('name'),email:val('email'),website:val('website'),sells:val('sells'),day:val('day'),time:val('time'),timeZone:zone,message:val('message')};
 if(endpoint){busy=1;send.setAttribute('aria-disabled','true');send.textContent='Sending';const ac=new AbortController(),to=setTimeout(()=>ac.abort(),20000);
  let ok=false;try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(d),signal:ac.signal});let j=null;try{j=await r.json()}catch{}ok=r.ok&&!(j&&(j.success===false||j.success==='false'||j.ok===false||j.error||(j.errors&&j.errors.length)))}catch{}
  clearTimeout(to);busy=0;send.removeAttribute('aria-disabled');
  if(ok){$('.who-name').textContent=d.name;$('.when').textContent=(d.day==='Any weekday'?'any weekday':d.day)+', '+d.time.toLowerCase();$('.fwin').classList.add('sent');box.hidden=true;const s=$('.sent-msg');s.hidden=false;s.focus({preventScroll:true});$('.fwin').scrollIntoView({block:'start',behavior:'auto'})}
  else{send.textContent='Try again';tell('err','<b>Your request did not go through.</b> Nothing was lost, your answers are still here. Check your connection and try again.'+(email?' Or write to <a href="mailto:'+esc(email)+'">'+esc(email)+'</a>.':''))}return}
 if(email){const body=['Name: '+d.name,'Email: '+d.email,d.website&&'Website: '+d.website,'I sell: '+d.sells,'Best day: '+d.day,'Best time: '+d.time+(zone?' ('+zone+')':''),d.message&&'\n'+d.message].filter(Boolean).join('\n');
  location.href='mailto:'+email+'?subject='+encodeURIComponent('Free call request from '+d.name)+'&body='+encodeURIComponent(body);
  tell('info','<b>Your email app should now be open with the request filled in.</b> It is not sent yet. Press send there. If nothing opened, write to <a href="mailto:'+esc(email)+'">'+esc(email)+'</a>.');return}
 tell('info','<b>This form is not connected yet.</b> Your request was not sent and nothing was saved.')});
})();
