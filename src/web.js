// Se une a letras.mjs y a los datos de los servicios al construir (ver construir.mjs).
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,phone=()=>innerWidth<=860;
const logo=el=>{const A=LG.a.match(/-?[\d.]+/g).map(Number),B=LG.b.match(/-?[\d.]+/g).map(Number);const s=el.firstChild,p=s.lastChild;let v=1,vel=0,to=1,raf=0,last=0;
 const draw=()=>{let i=0;p.setAttribute('d',LG.a.replace(/-?[\d.]+/g,()=>{const k=i++;return (A[k]+(B[k]-A[k])*v).toFixed(1)}));s.setAttribute('viewBox',`0 0 ${(LG.w+(v-1)*LG.d).toFixed(1)} ${LG.h}`)};
 const step=n=>{const dt=Math.min(.032,(n-last)/1000||.016);last=n;vel+=((to-v)*170-vel*13)*dt;v=Math.max(-.12,v+vel*dt);if(Math.abs(to-v)<.002&&Math.abs(vel)<.01){v=to;raf=0}else raf=requestAnimationFrame(step);draw()};
 draw();return (x,desde)=>{if(still)return;if(desde!=null){v=desde;vel=0;draw()}to=x;if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}};

/* ---------- Escenario: palabra que se estira ---------- */
const stages=new Set;
class Stage{
 constructor(el,word){this.el=el;this.area=el.closest('.nav2')||el;this.ptr=null;this.vis=true;
  this.io=new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!this.vis)this.sweep=performance.now();this.vis=v});this.io.observe(el);
  this.area.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&!e.pressure)return;const r=el.getBoundingClientRect();this.ptr=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]});
  for(const t of['pointerleave','pointercancel'])this.area.addEventListener(t,()=>this.ptr=null);
  this.ro=new ResizeObserver(()=>{const k=el.clientWidth+'x'+(el.clientHeight>>5);if(this.k&&this.k!==k)this.build(this.word,0,true);this.k=k});this.ro.observe(el);
  this.build(word,1);stages.add(this)}
 build(word,dir=1,keep){this.word=word;const el=this.el,W=el.clientWidth||innerWidth,H=el.clientHeight||400,port=W<H*1.15,k=port?(word.length>6?3:word.length>3?2:1):1,per=Math.ceil(word.length/k),parts=word.includes(' ')?word.split(' '):Array.from({length:k},(_,r)=>word.slice(r*per,(r+1)*per));
  el.style.setProperty('--g',(W<760?5:Math.max(6,W/165))+'px');el.innerHTML='';this.rows=[];let n=0;
  for(const part of parts){const row={e:document.createElement('div'),v:1,c:[]};row.e.className='row';[...part].forEach(c=>{const e=document.createElement('span'),o={e,b:c==='I'?.5:1,v:1,s:0,h:1,hs:0};e.className='cell';e.innerHTML=svg(c);if(!keep&&!still){o.h=.001;o.t0=performance.now()+(dir<0?word.length-n:n)*55;e.style.alignSelf=n%2?'flex-end':'flex-start'}n++;row.c.push(o);row.e.append(e)});this.rows.push(row);el.append(row.e)}
  this.sweep=keep||still?0:performance.now()+350}
 swap(word,dir){if(still){this.build(word);return}this.out=performance.now();this.word=word;clearTimeout(this.tm);this.tm=setTimeout(()=>{this.out=0;this.build(word,dir)},300)}
 tick(now){if(!this.vis)return;let q=this.ptr;if(!q&&this.sweep&&now>this.sweep&&now-this.sweep<1900)q=[(now-this.sweep)/1900,.5];
  this.rows.forEach((r,ri)=>{const y=(ri+.5)/this.rows.length;const rt=this.rows.length>1&&q?1+.6*Math.exp(-((y-q[1])**2)/.05):1;r.v+=(rt-r.v)*.12;r.e.style.flexGrow=r.v;
   const sum=r.c.reduce((a,c)=>a+c.v,0),n=r.c.length;let x=0;
   r.c.forEach((c,i)=>{const m=(x+c.v/2)/sum;x+=c.v;let t=c.b;
    if(q&&(this.rows.length===1||Math.abs(y-q[1])<.6/this.rows.length))t=c.b*(.72+1.15*Math.exp(-((m-q[0])**2)/(1.1/n/n)));else if(!q&&!still)t=c.b*(1+.14*Math.sin(now/1000+i*1.1+ri*2));
    c.s=(c.s+(t-c.v)*.08)*.76;c.v=Math.max(.001,c.v+c.s);c.e.style.flexGrow=c.v;
    const ht=this.out?0:c.t0&&now<c.t0?0:1;if(this.out||c.h!==1){c.hs=(c.hs+(ht-c.h)*(this.out?.16:.1))*.74;c.h=Math.max(.001,Math.min(1,c.h+c.hs));if(ht&&c.h>.995&&Math.abs(c.hs)<.003)c.h=1;c.e.style.height=c.h*100+'%'}})})}
 kill(){this.io.disconnect();this.ro.disconnect();clearTimeout(this.tm);stages.delete(this)}
}
/* ---------- Medición: eventos para Tag Manager ---------- */
const evento=(event,datos={})=>(window.dataLayer=window.dataLayer||[]).push({event,...datos});
/* ---------- Apariciones ---------- */
const seen=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),seen.unobserve(x.target))),{threshold:.3});
$$('.rv').forEach(h=>seen.observe(h));
/* ---------- Paso entre páginas: la cortina tapa, y la página nueva destapa ---------- */
const wipe=$('#wipe');let ido=0;
const ir=url=>{if(ido)return;if(still){location.href=url;return}ido=1;try{sessionStorage.setItem('cubre','1')}catch{}document.documentElement.classList.remove('cubre');wipe.classList.add('entra');setTimeout(()=>location.href=url,500);setTimeout(()=>{ido=0;wipe.classList.remove('entra')},4000)};
addEventListener('pageshow',e=>{if(e.persisted){ido=0;wipe.classList.remove('entra');document.documentElement.classList.remove('cubre');try{sessionStorage.removeItem('cubre')}catch{}}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;
 const h=a.href;if(h.startsWith('https://wa.me/'))evento('clic_whatsapp',{pagina:location.pathname});else if(h.startsWith('mailto:'))evento('clic_correo',{pagina:location.pathname});
 if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.origin!==location.origin||a.pathname===location.pathname)return;e.preventDefault();ir(h)});
/* ---------- Palabra gigante ---------- */
const arrows=(w,f)=>{const[a,b]=$$('.ar',w);a.onclick=()=>f(-1);b.onclick=()=>f(1)};
const col=i=>{document.body.style.setProperty('--b',SERV[i].b);document.body.style.setProperty('--i',SERV[i].i)};
const hs=$('#hs'),pag=document.body.dataset.pagina;let hero=null,go=null,auto=0,svc=0;
if(hs)hero=new Stage(hs,hs.dataset.palabra);if($('#nx'))new Stage($('#nx'),$('#nx').dataset.palabra);
if($('.pro')){const pr=$$('.pro .p');let pc=0;const P=k=>{pc=(k+pr.length)%pr.length;pr.forEach((b,j)=>b.classList.toggle('on',j===pc));$('#cap h3').replaceWith(Object.assign(document.createElement('h3'),{className:'h3',textContent:pr[pc].dataset.nombre}));$('#cap p').textContent=pr[pc].dataset.tipo};pr.forEach((b,k)=>b.onclick=()=>P(k));arrows($('.pw'),d=>P(pc+d));}
{const nd=$$('.need');nd.forEach(a=>{a.onpointerenter=a.onfocus=()=>nd.forEach(b=>b.classList.toggle('on',a===b))})}
if(pag==='inicio'){
 const ht=$('#ht'),titulo=t=>{ht.replaceChildren(...t.split(' ').flatMap((w,n)=>{const e=document.createElement('span');e.className='w';e.style.setProperty('--n',n);e.textContent=w;return n?[' ',e]:[e]}));ht.className='in'};
 // Reserva el alto del título y del resumen más largos para que nada salte al cambiar de servicio
 const medir=()=>[[ht,'t'],[$('#hp'),'r']].forEach(([e,k])=>{const c=e.cloneNode();c.removeAttribute('id');c.removeAttribute('aria-live');c.className='';c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;visibility:hidden;min-height:0;width:'+e.getBoundingClientRect().width+'px';e.after(c);const h=Math.max(...[e.textContent,...SERV.map(s=>s[k])].map(t=>{c.textContent=t;return c.offsetHeight}));c.remove();e.style.minHeight=h+'px'});
 document.fonts.ready.then(medir);let ancho=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ancho){ancho=innerWidth;medir()}});
 const setHero=(i,d,first)=>{svc=(i+6)%6;const s=SERV[svc];col(svc);if(!first){titulo(s.t);$('#hp').textContent=s.r;$('#hb').href=s.u;$('#hb').textContent=s.v}$$('.tabs button').forEach((b,k)=>b.setAttribute('aria-pressed',k===svc));if(!first)hero.swap(s.p,d)};
 const hp=$('#hp'),stop=()=>{clearInterval(auto);hp.setAttribute('aria-live','polite')};setHero(0,1,true);go=d=>{stop();setHero(svc+d,d)};arrows($('.hero .nav2'),go);
 $$('.tabs button').forEach((b,k)=>b.onclick=()=>{stop();if(k!==svc)setHero(k,k>=svc?1:-1)});
 if(!still)auto=setInterval(()=>{if(hero.vis&&!hero.ptr&&!document.hidden&&!$('.hf').matches(':hover,:focus-within'))setHero(svc+1,1)},5200);
}else if(pag==='servicio'){
 const pr=$('.proc'),st=$$('.step'),span=()=>pr.offsetHeight-innerHeight;go=d=>ir(d<0?hs.dataset.antes:hs.dataset.despues);arrows($('.sv .nav2'),go);
 const sc=()=>{if(phone())return;const p=Math.max(0,Math.min(.999,-pr.getBoundingClientRect().top/span()));st.forEach((e,j)=>e.classList.toggle('on',j===Math.floor(p*4)))};sc();addEventListener('scroll',sc,{passive:true});
 st.forEach((e,k)=>e.onclick=()=>{if(!phone())scrollTo({top:pr.getBoundingClientRect().top+scrollY+span()*(k+.5)/4,behavior:still?'auto':'smooth'})});
}
/* ---------- Formulario ---------- */
let pick=0;const setPick=k=>{pick=k;$('#sv').textContent=$('#q-servicio').value=$('#o'+k).textContent;$$('#so li').forEach((l,j)=>l.setAttribute('aria-selected',j===k))};
if($('#qf')){const F0=$('#qf'),bt=$('button.btn',F0),ok=$('#ok'),C=F0.dataset;const box=$('#sel'),b=$('#sb'),ul=$('#so'),li=$$('li',ul);let ac=0;
 const act=k=>{ac=(k+li.length)%li.length;li.forEach((l,j)=>l.classList.toggle('ac',j===ac));b.setAttribute('aria-activedescendant','o'+ac)};
 const op=v=>{ul.hidden=!v;box.classList.toggle('op',v);b.setAttribute('aria-expanded',v);if(v)act(pick);else b.removeAttribute('aria-activedescendant')};
 setPick(+$('#qf').dataset.servicio);b.onclick=()=>op(ul.hidden);li.forEach((l,k)=>{l.onpointermove=e=>{if((e.movementX||e.movementY)&&ac!==k)act(k)};l.onclick=()=>{setPick(k);op(false);b.focus({preventScroll:true})}});
 b.onkeydown=e=>{const k=e.key;if(k==='Tab')return op(false);if(k==='Escape'){op(false);return e.stopPropagation()}if(!['ArrowDown','ArrowUp','Enter',' ','Home','End'].includes(k))return;e.preventDefault();if(ul.hidden)return op(true);if(k==='ArrowDown')act(ac+1);else if(k==='ArrowUp')act(ac-1);else if(k==='Home')act(0);else if(k==='End')act(li.length-1);else{setPick(ac);op(false)}};
 const out=e=>{if(!box.contains(e.target))op(false)};document.addEventListener('pointerdown',out);
 const val=id=>$('#q-'+id).value.trim(),esCorreo=v=>/^\S+@\S+\.\S+$/.test(v);
 const F=[['nombre','Escribe tu nombre',v=>v],['contacto','Escribe un correo o teléfono válido para responderte',v=>esCorreo(v)||/^[+\d][\d\s().-]*$/.test(v)&&v.replace(/\D/g,'').length>=7]];
 const chk=([id,msg,vale])=>{const f=$('#q-'+id),bad=!vale(val(id));f.parentElement.classList.toggle('bad',bad);f.setAttribute('aria-invalid',bad);f.setAttribute('aria-describedby','e-'+id);$('#e-'+id).textContent=bad?msg:'';return!bad};
 F.forEach(f=>$('#q-'+f[0]).oninput=()=>{if($('#e-'+f[0]).textContent)chk(f)});
 const wa=()=>`https://wa.me/${C.wa}?text=`+encodeURIComponent(`Hola, soy ${val('nombre')}.\nServicio: ${val('servicio')}\nContacto: ${val('contacto')}${val('proyecto')?'\n\n'+val('proyecto'):''}`);
 const di=(t,url)=>{ok.textContent=t;if(url){const a=Object.assign(document.createElement('a'),{href:url,target:'_blank',rel:'noopener',textContent:'Abrir WhatsApp'});ok.append(' ',a)}};
 F0.onsubmit=async e=>{e.preventDefault();if(F0.botcheck.checked)return;const r=F.map(chk);di('');if(r.includes(false))return $('#q-'+F[r.indexOf(false)][0]).focus();
  if(!C.clave){window.open(wa(),'_blank','noopener');evento('generate_lead',{metodo:'whatsapp',servicio:val('servicio')});return di('Abrimos WhatsApp con tu solicitud lista para enviar. Si no se abrió, usa este enlace:',wa())}
  const datos=Object.fromEntries(new FormData(F0));if(esCorreo(val('contacto')))datos.email=val('contacto');
  const tx=bt.textContent;bt.disabled=true;bt.textContent='Enviando…';
  try{const q=await fetch(F0.action,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(datos),signal:AbortSignal.timeout(15000)}),j=await q.json();if(!q.ok||!j.success)throw 0;
   evento('generate_lead',{metodo:'formulario',servicio:val('servicio')});di(`Recibimos tu solicitud. Te responderemos a ${val('contacto')}.`);F0.reset();setPick(+C.servicio)}
  catch{di('No pudimos enviar tu solicitud. Tus datos siguen aquí: inténtalo de nuevo o envíalos por WhatsApp.',wa())}
  bt.disabled=false;bt.textContent=tx}}
/* ---------- Menú ---------- */
const cab=$('#top'),pildora=()=>{const p=menu.hidden&&scrollY>40;if(p){const e=document.elementsFromPoint(innerWidth/2,46).find(e=>!cab.contains(e));if(e){const c=getComputedStyle(e);cab.style.setProperty('--hb',c.getPropertyValue('--b'));cab.style.setProperty('--hi',c.getPropertyValue('--i'))}}cab.classList.toggle('pil',p)};
const menu=$('#menu'),mb=$('#mb'),shut=()=>{menu.hidden=true;document.documentElement.style.overflow='';cab.classList.remove('abre');pildora();mb.setAttribute('aria-expanded',false);mb.textContent='Menú'};
mb.onclick=()=>{if(!menu.hidden)return shut();menu.hidden=false;document.documentElement.style.overflow='hidden';cab.classList.add('abre');pildora();mb.setAttribute('aria-expanded',true);mb.textContent='Cerrar'};menu.onclick=shut;matchMedia('(min-width:861px)').addEventListener('change',shut);addEventListener('scroll',pildora,{passive:true});setInterval(()=>scrollY>40&&pildora(),400);pildora();
addEventListener('keydown',e=>{if(e.key==='Escape')shut();if(e.target.closest?.('form')||e.altKey||e.metaKey||e.ctrlKey)return;const d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(d&&hero&&hero.vis&&go)go(d)});
/* ---------- Logo ---------- */
const lh=logo($('.logo'));if(fine){$('.logo').onpointerenter=()=>lh(1.9);$('.logo').onpointerleave=()=>lh(1)}
/* ---------- Pie: el punto de la i salta sobre las letras y vuelve a su sitio ---------- */
{const fw=$('#fw'),pz=$$('.lt',fw),pt=$('.pt',fw),X=2221.6,Y=107.6,BASE=837,hun=pz.map(()=>0),vel=pz.map(()=>0);let raf=0,t0=0,prev=0,ruta=[],toque=-1;
 // [x, y, altura del salto, duración, piezas que se hunden al caer]
 const arcos=[[461,139,0],[904,139,1],[1349,139,2],[1792,139,3]],fin=[[X,Y,330,.5,[4]],[X,Y,110,.32,[4]],[X,Y,36,.2,[]]];
 const saltos=desde=>[desde,...arcos.map(([x,y,p],i)=>[x,y,i?250:desde[0]<0?120:420,i?.38:.6,[p]]),...fin];
 const pinta=(x,y,sx,sy)=>pt.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)}) translate(${-X} ${-Y})`);
 const paso=n=>{const dt=Math.min(.032,(n-prev)/1000);prev=n;let t=(n-t0)/1000,i=1,vivo=false;while(i<ruta.length&&t>ruta[i][3]){t-=ruta[i][3];i++}
  while(toque<i-1){toque++;if(toque>0)ruta[toque][4].forEach(p=>vel[p]-=toque>=ruta.length-2?1.1:2.3)}
  if(i<ruta.length){vivo=true;const[a,b]=[ruta[i-1],ruta[i]],k=t/b[3],caida=Math.min(k,1-k)*b[3],ap=i>1?Math.max(0,1-caida/.05)*.2:0,est=Math.abs(k-.5)*.14;pinta(a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k-4*b[2]*k*(1-k)+ap*90,1+ap-est,1-ap+est)}else pinta(X,Y,1,1);
  pz.forEach((e,p)=>{vel[p]+=(-hun[p]*260-vel[p]*15)*dt;hun[p]+=vel[p]*dt;if(Math.abs(hun[p])>.0005||Math.abs(vel[p])>.005)vivo=true;else hun[p]=vel[p]=0;e.setAttribute('transform',`translate(0 ${BASE}) scale(1 ${(1+hun[p]).toFixed(4)}) translate(0 ${-BASE})`)});
  raf=vivo?requestAnimationFrame(paso):0};
 const corre=()=>{if(!raf){prev=performance.now();raf=requestAnimationFrame(paso)}};
 const salta=desde=>{if(ruta.length&&performance.now()-t0<ruta.slice(1).reduce((a,r)=>a+r[3],0)*1000)return;ruta=saltos(desde);toque=-1;t0=performance.now();corre()};
 if(!still){new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();salta([-260,-60])}},{threshold:.6}).observe(fw);
  pz.forEach((e,p)=>e.addEventListener('pointerenter',()=>{vel[p]-=1.6;corre()}));fw.addEventListener('click',()=>salta([X,Y]));pt.addEventListener('pointerenter',()=>salta([X,Y]))}}
/* ---------- Cookies: Tag Manager solo carga si la persona acepta ---------- */
const ck=$('#ck');if(ck){let v=null;try{v=localStorage.getItem('cookies')}catch{}
 const gtm=()=>{if(window.gtmListo)return;window.gtmListo=1;evento('gtm.js',{'gtm.start':Date.now()});document.head.append(Object.assign(document.createElement('script'),{async:true,src:'https://www.googletagmanager.com/gtm.js?id='+ck.dataset.gtm}))};
 const elige=x=>{const habia=window.gtmListo;try{localStorage.setItem('cookies',x)}catch{}ck.hidden=true;if(x==='si')gtm();else if(habia)location.reload()};
 if(v==='si')gtm();else if(v!=='no')ck.hidden=false;$('#ck-si').onclick=()=>elige('si');$('#ck-no').onclick=()=>elige('no');$('#ck-ver').onclick=()=>{ck.hidden=false;$('#ck-si').focus()}}
/* ---------- Puntero ---------- */
const cur=$('#cur');let cx=0,cy=0,tx=0,ty=0,sx=0,ang=0,shown=false;
if(fine&&!still){document.documentElement.classList.add('cur');
 let ult=null;const upd=t=>{if(!t||!t.closest)return;const n=t.closest('.need');if(n&&n!==ult){const e=getComputedStyle(n);['--i','--b'].forEach(k=>cur.style.setProperty(k,e.getPropertyValue(k)));$('span',cur).replaceChildren($('.il svg',n).cloneNode(true))}ult=n;const m=t.closest('input,textarea,.nav2>.ar')?'no':n?'ico':t.closest('.next')?'ver':t.closest('a,button,summary,li[role=option]')&&!t.closest('.step.on,.p.on')?'lnk':'';cur.className=m;cur.style.opacity=m==='no'?0:1};
 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(!shown){shown=true;cx=e.clientX;cy=e.clientY}tx=e.clientX;ty=e.clientY;upd(e.target)},{passive:true});
 const re=()=>shown&&upd(document.elementFromPoint(tx,ty));addEventListener('scroll',re,{passive:true});setInterval(re,400);
 document.documentElement.addEventListener('pointerleave',()=>{shown=false;cur.style.opacity=0});addEventListener('pointerdown',()=>cur.classList.add('dn'));addEventListener('pointerup',()=>cur.classList.remove('dn'))}
const loop=now=>{stages.forEach(s=>s.tick(now));if(fine){const dx=(tx-cx)*.32,dy=(ty-cy)*.32;cx+=dx;cy+=dy;const v=Math.hypot(dx,dy),big=/ver|ico/.test(cur.className);sx+=(Math.min(v/(big?70:20),big?.35:1.6)-sx)*.25;if(v>.6)ang=Math.atan2(dy,dx);const a=big||sx<.04?0:ang,k=1+sx;cur.style.transform=`translate(${cx}px,${cy}px) rotate(${a}rad) scale(${big?1+sx*Math.abs(Math.cos(ang)):k},${big?1:1/Math.sqrt(k)})`}requestAnimationFrame(loop)};
requestAnimationFrame(loop);
