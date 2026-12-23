// KYRONIQ · motion enhancements for native controls. All calculations stay in enterprise.js.
const kyGlass=(()=>{
 const ease='cubic-bezier(.2,.8,.18,1)', bounce='cubic-bezier(.2,.88,.25,1.14)'
 const motion=()=>canMove()&&!!Element.prototype.animate
 const on=(el,events,fn,opts)=>events.split(' ').forEach(type=>el.addEventListener(type,fn,opts))
 const press=(el,yes)=>el.classList.toggle('held',yes)
 const near=(a,b)=>Math.abs(a-b)<.01

 // The active dropdown moves from its previous geometry, even when the pointer
 // changes menus before the first one has finished opening.
 let current=null
 function menuMotion(){
  if(document.documentElement.hasAttribute('data-popup-kit'))return
  const next=$('header .down[aria-expanded=true]'),old=current
  if(old===next)return
  current=next
  const p=old?.nextElementSibling,q=next?.nextElementSibling
  let from=null
  if(p){
   p.inert=true
   if(motion()&&(desktop.matches||old.matches('.lang'))){
    p.setAttribute('data-fold','')
    from=p.getBoundingClientRect()
    p.getAnimations().forEach(x=>x.cancel())
    if(!next){
     const r=old.getBoundingClientRect(),box=p.getBoundingClientRect()
     const scale=Math.min(1,r.width/box.width)
     const end='translate('+(r.left-box.left)+'px,'+(r.top-box.top)+'px) scale('+scale+','+r.height/box.height+')'
     const close=p.animate([{opacity:1,transform:'none'},{opacity:.66,offset:.46},{opacity:0,transform:end,borderRadius:'55px'}],{duration:225,easing:'cubic-bezier(.45,0,.42,1)'})
     close.onfinish=()=>p.removeAttribute('data-fold')
    }else p.removeAttribute('data-fold')
   }
  }
  if(!next)return
  q.inert=false
  q.removeAttribute('data-fold')
  q.getAnimations({subtree:true}).forEach(a=>a.cancel())
  if(!motion())return
  const jump=from&&desktop.matches&&old.closest('nav')&&next.closest('nav')&&from.width
  const a=jump?from:next.getBoundingClientRect(),b=q.getBoundingClientRect()
  if(!b.width)return
  const x=a.left-b.left,y=a.top-b.top,sx=a.width/b.width,sy=a.height/b.height
  const start='translate('+x+'px,'+y+'px) scale('+sx+','+sy+')'
  const mobile=!desktop.matches&&!next.matches('.lang')
  const keys=mobile?[{opacity:0,transform:'translateY(-8px)'},{opacity:1,transform:'none'}]:[
   {transform:start,opacity:jump?1:.15,borderRadius:jump?'22px':'80px'},
   {transform:'translate('+(-x*.035)+'px,4px) scale(1.015,1.027)',opacity:1,offset:.69,borderRadius:'21px'},
   {transform:'none',opacity:1,borderRadius:'22px'}]
  q.animate(keys,{duration:jump?360:430,easing:ease})
  Array.from(q.children).forEach((item,i)=>item.animate([
   {opacity:0,transform:'translateY(-8px) scale(1.035)',filter:'blur(3px)'},
   {opacity:1,transform:'none',filter:'blur(0px)'}],
   {duration:255,delay:(jump?32:83)+17*i,fill:'backwards',easing:ease}))
 }
 const menus=new MutationObserver(menuMotion)
 all('header .down').forEach(b=>menus.observe(b,{attributes:true,attributeFilter:['aria-expanded']}))

 // Segmented controls move in two dimensions so wrapped labels, vertical
 // lists and small-screen grids keep a single continuous selection.
 function place(el,b,animate=true){
  const l=el.querySelector('.lens9')
  if(!b?.offsetWidth||!l)return
  const x=b.offsetLeft,y=b.offsetTop,width=b.offsetWidth,height=b.offsetHeight
  const end={x,y,width,height,opacity:1,scaleX:1,scaleY:1}
  if(!window.gsap){Object.assign(l.style,{width:width+'px',height:height+'px',transform:'translate('+x+'px,'+y+'px)',opacity:1});return}
  const dx=x-gsap.getProperty(l,'x'),dy=y-gsap.getProperty(l,'y')
  gsap.killTweensOf(l)
  if(!animate||!motion()||!l.offsetWidth){gsap.set(l,end);return}
  const side=Math.abs(dx)>=Math.abs(dy)
  l.style.setProperty('--beam',dx>0?'79%':'21%')
  gsap.to(l,{x,y,width,height,duration:.43,opacity:1,ease:'back.out(.88)'})
  gsap.timeline().to(l,{scaleX:side?1.105:.975,scaleY:side?1.035:1.13,duration:.115,ease:'power2.out'})
    .to(l,{scaleX:1,scaleY:1,duration:.33,ease:'back.out(1.6)'})
 }
 function bindRail(el){
  let drag,block=false
  const vertical=el.matches('#policies,#priorities')
  el.addEventListener('pointerdown',e=>{
   const hit=e.target.closest('button')
   if(!hit||!e.isPrimary||e.button!==0||vertical&&e.pointerType==='touch')return
   block=false
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,hit,items:Array.from(el.querySelectorAll('button')),lens:el.querySelector('.lens9')}
   press(el,true)
  })
  el.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return
   const d=drag,dx=e.clientX-d.x,dy=e.clientY-d.y
   if(!d.active){
    if(Math.hypot(dx,dy)<6)return
    if(e.pointerType==='touch'&&Math.abs(dy)>Math.abs(dx)){drag=null;press(el,false);return}
    el.setPointerCapture(d.id);d.active=true
   }
   const r=el.getBoundingClientRect(),cx=e.clientX-r.left-el.clientLeft,cy=e.clientY-r.top-el.clientTop
   const dist=b=>Math.hypot(cx-b.offsetLeft-b.offsetWidth/2,cy-b.offsetTop-b.offsetHeight/2)
   d.hit=d.items.reduce((best,b)=>dist(b)<dist(best)?b:best)
   const {hit,lens}=d,width=hit.offsetWidth,height=hit.offsetHeight
   const x=vertical?hit.offsetLeft:clamp(cx-width/2,4,el.clientWidth-width-4)
   const y=vertical?clamp(cy-height/2,0,el.clientHeight-height):hit.offsetTop
   if(motion())gsap.to(lens,{x,y,width,height,scaleX:1.035,scaleY:1.07,duration:.095,ease:'power2.out',overwrite:true})
   else place(el,hit,false)
   d.items.forEach(b=>b.toggleAttribute('data-glide',b===hit))
  })
  function end(e){
   if(!drag||e.pointerId!=null&&e.pointerId!==drag.id)return
   const d=drag;drag=null;press(el,false)
   if(!d.active)return
   block=true
   d.items.forEach(b=>b.removeAttribute('data-glide'))
   if(e.type==='pointerup'&&d.hit.isConnected){
    d.hit.focus({preventScroll:true})
    if(d.hit.getAttribute('aria-pressed')!=='true'){d.hit.click();return}
   }
   place(el,el.querySelector('[aria-pressed=true]'))
  }
  on(window,'pointerup pointercancel blur',end);on(el,'lostpointercapture',end)
  el.addEventListener('click',e=>{if(block&&e.detail){block=false;e.preventDefault();e.stopImmediatePropagation()}},true)
 }

 // Each slider uses an ordinary range for touch and keyboard movement and an
 // exact numeric field. Larger typed values extend the quick adjustment range.
 const bounds={volume:2400,saved:15,hour:60,running:1800,setup:7500,calls:80000,unit:40,fallback:100,budget:400}
 const sliders=new Map()
 const readout=document.createElement('div')
 readout.className='pocketTotal'
 readout.setAttribute('aria-hidden','true')
 readout.innerHTML='<span></span><b></b>'
 document.body.append(readout)
 let vanish
 function quiet(){clearTimeout(vanish);readout.classList.remove('show')}
 function preview(track){
  if(innerWidth>900)return
  const isModel=!!track.closest('#sim'),target=isModel?$('#budgetRead strong'):$('#net')
  if(!target||target.closest('.invalid')){quiet();return}
  const r=track.getBoundingClientRect(),atTop=r.top>innerHeight*.44
  const total=target.getBoundingClientRect()
  if(total.top>75&&total.bottom<innerHeight-24){quiet();return}
  const key=isModel?'rate':'netShort'
  readout.firstChild.textContent=buyerWords[key][{en:0,el:1,bg:2}[lang]]
  readout.lastChild.textContent=target.textContent
  readout.classList.toggle('above',atTop)
  readout.classList.add('show')
  clearTimeout(vanish)
  vanish=setTimeout(quiet,isModel?1250:1950)
 }
 on(window,'blur resize hashchange scroll',quiet,{passive:true})
 document.addEventListener('localechange',quiet)
 $('#includeCost').addEventListener('change',()=>queueMicrotask(()=>preview($('#linkApi'))))
 function sync(key,reset=false){
  const {num,bar,track}=sliders.get(key)
  if(reset)bar.max=bounds[key]
  if(!num.validity.valid)return
  const v=num.valueAsNumber
  if(v>+bar.max)bar.max=Math.min(+num.max,Math.ceil(v/bounds[key])*bounds[key])
  bar.value=v
  track.style.setProperty('--level',(100*v/bar.max)+'%')
 }
 function slider(key,change){
  const num=$('#n-'+key),box=num.parentElement
  const track=document.createElement('div')
  track.className='track10'
  track.innerHTML='<div class="railLine" aria-hidden="true"><div class="wet"></div><i class="cap"><b></b></i></div><input min="0" type="range" aria-labelledby="label-'+key+'">'
  const bar=track.querySelector('input')
  bar.step=num.step;bar.max=bounds[key]
  box.append(track)
  const roi=!!box.closest('#roiInputs')
  let face=null
  if(roi){
   face=document.createElement('span')
   face.className='runningValue';face.setAttribute('aria-hidden','true')
   box.append(face)
   num.addEventListener('focus',()=>box.classList.remove('counting'))
  }
  sliders.set(key,{num,bar,track,face});sync(key)
  num.addEventListener('input',()=>{box.classList.remove('counting');sync(key,true);change()})
  bar.addEventListener('input',()=>{
   if(roi)box.classList.add('counting')
   num.value=bar.value;sync(key);change();preview(track)
  })
  on(bar,'pointerdown keydown',e=>{if(e.type==='pointerdown'?e.isPrimary&&e.button===0:/^Arrow|^Page|^End|^Home/.test(e.key))press(track,true)})
  on(bar,'blur keyup pointercancel lostpointercapture',()=>press(track,false))
  on(window,'pointerup pointercancel blur',()=>press(track,false))
 }
 // Only the presentation trails the pointer. The numeric field always holds
 // the selected value, including when a brief is opened halfway through a drag.
 function showInputs(frame,done){
  for(const [key,{num,face}] of sliders){
   if(!face||!num.parentElement.classList.contains('counting'))continue
   if(done){num.parentElement.classList.remove('counting');continue}
   const step=Number(num.step),v=Math.round(frame[key]/step)*step
   const text=String(+v.toFixed(2)).replace('.',lang==='en'?'.':',')
   if(face.textContent!==text)face.textContent=text
  }
 }
 function distance(a,b){
  let diff=Math.abs(a.api-b.api)/Math.max(500,a.api,b.api)
  for(const [key,{bar,face}] of sliders)if(face)
   diff=Math.max(diff,Math.abs(a[key]-b[key])/Math.max(Number(bar.max),a[key],b[key]))
  return diff
 }
 function mirrorTotal(str){
  if(readout.classList.contains('show')&&readout.firstChild.textContent===buyerWords.netShort[{en:0,el:1,bg:2}[lang]]&&readout.lastChild.textContent!==str)readout.lastChild.textContent=str
 }
 const lastTotals=new WeakMap()
 function number(el,str,val){
  const prev=lastTotals.get(el)
  if(prev?.str===str&&el.textContent===str)return
  lastTotals.set(el,{str,val})
  if(!prev||!motion()||!el.offsetWidth||el.textContent!==prev.str||str.length>16){
   el.textContent=str;return
  }
  const up=val>prev.val?1:-1
  const old=prev.str.split('').reverse()
  const rolling=performance.now()-(Number(el.dataset.flip)||0)<115
  el.dataset.flip=performance.now()
  const chars=Array.from(str,(c,i)=>{
   const k=str.length-i-1,was=old[k]
   if(!/\d/.test(c)||c===was)return document.createTextNode(c)
   const tile=document.createElement('span')
   tile.className='counter10'
   const face=document.createElement('span')
   face.textContent=c;tile.append(face)
   if(!rolling&&/\d/.test(was)){
    const tail=document.createElement('span')
    tail.setAttribute('aria-hidden','true')
    tail.dataset.was=was;tile.append(tail)
   }
   if(rolling)tile.classList.add('rolling')
   tile.style.setProperty('--drift',up+'em')
   tile.style.setProperty('--lag',Math.min(5,k)*9+'ms')
   return tile
  })
  el.replaceChildren(...chars)
 }
 function faq(){
  const list=$('#faqs')
  list.querySelectorAll('details').forEach(d=>d.name='governance')
  list.onkeydown=e=>{
   if(!e.target.matches('summary'))return
   const items=Array.from(list.querySelectorAll('summary')),i=items.indexOf(e.target)
   if(e.key==='Escape'){e.target.parentElement.open=false;return}
   const j={ArrowDown:(i+1)%items.length,ArrowUp:(i+items.length-1)%items.length,Home:0,End:items.length-1}[e.key]
   if(j===undefined)return
   e.preventDefault();items[j].focus({preventScroll:true});items[j].parentElement.open=true
   items[j].scrollIntoView({block:'nearest',behavior:'instant'})
  }
 }

 // A drag previews the switch directly. A tap and Space still use the real
 // checkbox, preserving label activation, focus and disabled behavior.
 const sw=$('#includeCost'),shell=sw.parentElement
 let start=null,swallow=false
 sw.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary||sw.disabled)return
  swallow=false;start={x:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp}
  sw.setPointerCapture(e.pointerId);press(shell,true)
 })
 sw.addEventListener('pointermove',e=>{
  if(!start||start.id!==e.pointerId)return
  const dx=e.clientX-start.x
  if(!start.dragging&&Math.abs(dx)<4)return
  const v=clamp(Number(sw.checked)+dx/24,0,1)
  start.dragging=true
  shell.style.setProperty('--shift',v*24+'px')
 })
 on(sw,'pointerup pointercancel lostpointercapture',e=>{
  if(!start||start.id!==e.pointerId)return
  const d=start;start=null;press(shell,false);shell.style.removeProperty('--shift')
  if(!d.dragging||e.type!=='pointerup')return
  const dx=e.clientX-d.x,fling=Math.abs(dx)/Math.max(1,e.timeStamp-d.time)>.32
  const now=fling?dx>0:Number(sw.checked)+dx/24>.5
  if(now!==sw.checked){
   sw.checked=now;sw.dispatchEvent(new Event('input',{bubbles:true}));sw.dispatchEvent(new Event('change',{bubbles:true}))
  }
  swallow=true;setTimeout(()=>swallow=false,350)
 })
 sw.addEventListener('click',e=>{if(swallow&&e.detail){e.preventDefault();swallow=false}})
 sw.addEventListener('change',()=>{
  if(motion())shell.querySelector('i').animate([{scale:'1'},{scale:'1.22 1.12',offset:.43},{scale:'1'}],{duration:380,easing:ease})
 })

 // Local date preference, no calendar connection. Each wheel commits only
 // when the user confirms all three segments. Days start tomorrow.
 function reel(t){
  const open=$('#pickTime'),box=$('#reels'),note=$('#timeNote'),label=$('#wishText')
  const wheels=all('#reels [role=spinbutton]')
  let choice=null,base,short,long,drums
  const z=Intl.DateTimeFormat().resolvedOptions().timeZone
  const two=v=>String(v).padStart(2,'0')
  function format(){
   const locale={en:'en-GB',bg:'bg-BG',el:'el-GR'}[lang]
   short=new Intl.DateTimeFormat(locale,{weekday:'short',day:'numeric',month:'short'})
   long=new Intl.DateTimeFormat(locale,{weekday:'short',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
  }
  const dateAt=n=>new Date(base.getFullYear(),base.getMonth(),base.getDate()+1+n,12)
  const value=()=>choice?long.format(choice)+' · '+z:''
  function refresh(){
   format()
   if(choice&&choice<=new Date())choice=null
   label.textContent=value()||t('optionalTime')
   open.classList.toggle('picked',!!choice)
   note.textContent=z+' · '+t('timeNote')
  }
  function drum(el,i,last){
   const drum={v:0}
   const item=n=>i===0?short.format(dateAt(n)):two(n*(i===2?15:1))
   let target=0,grab=null,lastPos=null,buffer='',timer,wheel=0,wheelTimer
   const rows=Array.from({length:7},()=>{
    const row=document.createElement('span');row.setAttribute('aria-hidden','true');el.append(row);return row
   })
   function paint(){
    const pos=Math.round(drum.v)
    for(let j=0;j<rows.length;j++){
     const n=pos+j-3,offset=n-drum.v,row=rows[j]
     if(lastPos!==pos)row.textContent=n<0||n>last?'':item(n)
     const a=clamp(offset,-3,3)*.417
     row.style.transform='translate3d(0,'+(Math.sin(a)*97)+'px,'+((Math.cos(a)-1)*97)+'px) rotateX('+(-a)+'rad)'
     row.style.opacity=String(Math.max(0,1-Math.abs(offset)*.38))
    }
    lastPos=pos
   }
   function pick(n,move=true){
    target=clamp(Math.round(n),0,last)
    el.setAttribute('aria-valuenow',String(i===0?target+1:i===1?target:target*15))
    el.setAttribute('aria-valuetext',item(target))
    window.gsap?.killTweensOf(drum)
    const gap=Math.abs(drum.v-target)
    if(!move||!motion()||near(drum.v,target)){drum.v=target;paint();return}
    gsap.to(drum,{v:target,duration:Math.min(.7,.32+gap*.035),ease:'back.out(.78)',onUpdate:paint})
   }
   function finish(e){
    if(!grab||e.pointerId!==grab.id)return
    const down=grab;grab=null
    if(e.type!=='pointerup'){pick(target);return}
    if(!down.drag){
     const b=el.getBoundingClientRect()
     pick(target+Math.round((e.clientY-b.top-b.height/2)/40))
    }else{
     const velocity=(e.timeStamp-down.time<100&&motion())?down.speed:0
     pick(drum.v+clamp(velocity*140,-9,9))
    }
   }
   el.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return
    el.focus({preventScroll:true});el.setPointerCapture(e.pointerId)
    window.gsap?.killTweensOf(drum)
    grab={y:e.clientY,last:e.clientY,id:e.pointerId,v:drum.v,time:e.timeStamp,speed:0}
   }
   el.onpointermove=e=>{
    if(!grab||grab.id!==e.pointerId)return
    const dy=(grab.y-e.clientY)/40
    if(!grab.drag&&Math.abs(dy)<.12)return
    grab.drag=true
    const v=grab.v+dy,lim=clamp(v,0,last)
    drum.v=lim+(motion()?Math.tanh(v-lim)*.55:0)
    const dt=e.timeStamp-grab.time
    if(dt>=5){grab.speed=(grab.last-e.clientY)/40/dt;grab.last=e.clientY;grab.time=e.timeStamp}
    paint()
   }
   on(el,'pointerup pointercancel lostpointercapture',finish)
   el.addEventListener('wheel',e=>{
    if(e.ctrlKey||!e.deltaY||grab)return
    e.preventDefault()
    wheel+=e.deltaY*(e.deltaMode===1?20:e.deltaMode===2?100:1)
    if(Math.abs(wheel)>=36){
     pick(target+Math.sign(wheel)*Math.min(4,Math.max(1,Math.floor(Math.abs(wheel)/85))));wheel=0
    }
    clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{if(Math.abs(wheel)>=3)pick(target+Math.sign(wheel));wheel=0},160)
   },{passive:false})
   el.onkeydown=e=>{
    if(e.metaKey||e.altKey||e.ctrlKey)return
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();wheels[(i+(e.key==='ArrowRight'?1:2))%3].focus();return}
    if(e.key==='Enter'){e.preventDefault();$('#setTime').click();return}
    const n={ArrowDown:target+1,ArrowUp:target-1,PageDown:target+(i?4:7),PageUp:target-(i?4:7),Home:0,End:last}[e.key]
    if(n!=null){e.preventDefault();pick(n);return}
    if(!/^\d$/.test(e.key))return
    e.preventDefault();clearTimeout(timer);buffer=(buffer+e.key).slice(i? -2:-3)
    const num=+buffer
    if(!i){
     for(let j=0;j<=last;j++)if(dateAt(j).getDate()===num){pick(j);break}
    }else pick(num/(i===2?15:1))
    timer=setTimeout(()=>buffer='',850)
   }
   return {pick,get:()=>target,reset:n=>{lastPos=null;buffer='';wheel=0;grab=null;pick(n,false)}}
  }
  drums=wheels.map((el,i)=>drum(el,i,[179,23,3][i]))
  function close(focus=true){
   box.hidden=true;open.setAttribute('aria-expanded','false')
   if(focus)open.focus({preventScroll:true})
  }
  open.onclick=()=>{
   if(!box.hidden){close();return}
   refresh()
   base=new Date()
   let day=0
   if(choice)for(let j=0;j<180;j++)if(dateAt(j).toDateString()===choice.toDateString()){day=j;break}
   const defaults=[day,choice?.getHours()??10,choice?choice.getMinutes()/15:0]
   box.hidden=false;open.setAttribute('aria-expanded','true')
   drums.forEach((d,i)=>d.reset(defaults[i]))
   if(motion())box.animate([{opacity:0,transform:'translateY(-8px) scale(.96)'},{opacity:1,transform:'none'}],{duration:340,easing:bounce})
   if(open.matches(':focus-visible'))wheels[0].focus({preventScroll:true})
   $('#preference').scrollIntoView({block:'nearest',behavior:motion()?'smooth':'instant'})
  }
  $('#setTime').onclick=()=>{
   const [day,h,m]=drums.map(d=>d.get())
   const when=dateAt(day);when.setHours(h,m*15,0,0)
   if(when.getHours()!==h||when.getMinutes()!==m*15||when<=new Date()){
    drums[1].pick(when.getHours());drums[2].pick(when.getMinutes()/15);return
   }
   choice=when;refresh();close();$('#briefStatus').textContent=''
  }
  $('#clearTime').onclick=()=>{choice=null;refresh();close();$('#briefStatus').textContent=''}
  $('#demo').addEventListener('close',()=>close(false))
  $('#preference').addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden){e.preventDefault();e.stopPropagation();close()}})
  return {value,refresh}
 }
 return {place,bindRail,slider,sync,number,faq,reel,showInputs,distance,mirrorTotal}
})()
