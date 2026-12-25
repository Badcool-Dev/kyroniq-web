// Motion is opt-in to the platform's accessibility and input preferences.
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const canMove=()=>!!window.gsap&&!reduced.matches
const fine=matchMedia('(hover:hover) and (pointer:fine)')
const desktop=matchMedia('(min-width:981px)')
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v))
function point(el,e){
 const r=el.getBoundingClientRect()
 return [clamp((e.clientX-r.left)/r.width,0,1),clamp((e.clientY-r.top)/r.height,0,1)]
}
function light(el,x,y,key='l'){
 el.style.setProperty('--'+key+'x',Math.round(100*x)+'%')
 el.style.setProperty('--'+key+'y',Math.round(100*y)+'%')
}
// Pointer hardware can report many samples before a single display refresh.
// Batch decorative light updates without delaying clicks or slider input.
const reflections=new Map()
let lightFrame=0
function reflect(el,e,key){
 reflections.set(el,{clientX:e.clientX,clientY:e.clientY,key})
 if(lightFrame)return
 lightFrame=requestAnimationFrame(()=>{
  lightFrame=0
  const updates=[]
  for(const [surface,event] of reflections){
   if(surface.isConnected&&surface.matches(':hover'))updates.push([surface,...point(surface,event),event.key])
  }
  reflections.clear()
  for(const args of updates)light(...args)
 })
}
// Workflow selections and tour thumbnails share the same spring.
function glide(lens,x,width,animate=true,stretch=.08){
 const can=canMove()&&animate&&lens.offsetWidth>0
 if(!window.gsap){
  lens.style.width=width+'px';lens.style.transform='translateX('+x+'px)';lens.style.opacity=1
  return
 }
 const from=Number(gsap.getProperty(lens,'x'))
 gsap.killTweensOf(lens)
 const end={x,width,opacity:1,scaleX:1,scaleY:1}
 if(!can){gsap.set(lens,end);return}
 const pulling=Math.abs(x-from)>6
 gsap.to(lens,{x,width,opacity:1,duration:.39,ease:'back.out(1.05)'})
 if(pulling)gsap.to(lens,{scaleX:1+stretch,scaleY:1-stretch*.8,duration:.105,ease:'power2.out'})
 gsap.to(lens,{scaleX:1,scaleY:1,duration:.31,delay:pulling?.105:0,ease:'back.out(1.6)'})
}
desktop.addEventListener('change',()=>closeMenus())

const group=$('#scenarios')
let drag=null,ignoreClick=false
const controls=()=>all('#scenarios button')
function positionSelection(animate=false){
 const active=group.querySelector('[aria-pressed=true]')
 if(!active||drag)return
 let slider=group.querySelector('.follower')
 if(!slider){
  slider=document.createElement('span');slider.className='follower'
  slider.setAttribute('aria-hidden','true');group.prepend(slider);animate=false
 }
 slider.style.setProperty('--px','45%')
 glide(slider,active.offsetLeft,active.offsetWidth,animate,.11)
}
function layout(){
 positionSelection()
}
group.addEventListener('keydown',e=>{
 const buttons=controls(),index=buttons.indexOf(e.target)
 if(index<0)return
 const next={ArrowLeft:(index+buttons.length-1)%buttons.length,ArrowRight:(index+1)%buttons.length,Home:0,End:buttons.length-1}[e.key]
 if(next===undefined)return
 e.preventDefault();selectScene(next);buttons[next].focus({preventScroll:true})
})
group.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||!e.target.closest('button'))return
 ignoreClick=false
 const buttons=controls()
 drag={pointer:e.pointerId,x:e.clientX,y:e.clientY,moved:false,hit:scene,
  boxes:buttons.map(b=>({center:b.offsetLeft+b.offsetWidth/2,w:b.offsetWidth})),buttons}
})
group.addEventListener('pointermove',e=>{
 if(!drag||drag.pointer!==e.pointerId)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(!drag.moved){
  if(Math.abs(dy)>7&&Math.abs(dy)>Math.abs(dx)){drag=null;return}
  if(Math.abs(dx)<5)return
  drag.moved=true;group.setPointerCapture(e.pointerId)
  group.classList.add('dragging')
 }
 const {boxes,buttons}=drag,slider=group.querySelector('.follower')
 const cx=clamp(e.clientX-group.getBoundingClientRect().left,boxes[0].center,boxes.at(-1).center)
 const closest=boxes.reduce((best,b,i)=>Math.abs(b.center-cx)<Math.abs(boxes[best].center-cx)?i:best,0)
 drag.hit=closest
 buttons.forEach((b,i)=>b.toggleAttribute('data-hover',i===closest))
 const width=boxes[closest].w
 const x=clamp(cx-width/2,5,group.clientWidth-width-5)
 if(canMove()){
  slider.style.setProperty('--px',(dx>0?72:28)+'%')
  gsap.to(slider,{x,width,scaleX:1.04,scaleY:1.09,opacity:1,duration:.12,ease:'power2.out',overwrite:true})
 }else glide(slider,buttons[closest].offsetLeft,width,false)
})
function endDrag(e){
 if(!drag||(e.pointerId!=null&&drag.pointer!==e.pointerId))return
 const {moved,hit,buttons}=drag;drag=null
 if(!moved)return
 ignoreClick=true;setTimeout(()=>{ignoreClick=false},400)
 group.classList.remove('dragging')
 buttons.forEach(b=>b.removeAttribute('data-hover'))
 if(e.type==='pointerup'){
  if(scene!==hit)selectScene(hit)
  else positionSelection(true)
  buttons[hit].focus({preventScroll:true})
 }else positionSelection(true)
}
group.addEventListener('click',e=>{if(ignoreClick&&e.detail){e.preventDefault();e.stopImmediatePropagation();ignoreClick=false}},true)
for(const name of ['pointerup','pointercancel','blur'])window.addEventListener(name,endDrag)
group.addEventListener('lostpointercapture',endDrag)
document.addEventListener('localechange',()=>{drag=null;layout()})
new ResizeObserver(layout).observe(group)
document.fonts.ready.then(layout)
layout()

// Keep hit areas stationary. Light follows the pointer once per frame,
// and a bounded wave marks a press without chasing the pointer.
const buttons='.btn,.circle,#openHero'
document.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!canMove())return
 const button=e.target.closest(buttons)
 if(button)reflect(button,e)
 const card=e.target.closest('.deploy>div,#modules button,#dashboard,#preview .viewerHead')
 if(card)reflect(card,e,'c')
},{passive:true})
function pressFeedback(e){
 const button=e.target.closest?.(buttons)
 if(!button||!canMove()||button.matches(':disabled'))return
 const [x,y]=e.type==='pointerdown'?point(button,e):[.5,.5]
 const previous=button.querySelector('.splash')
 if(previous){gsap.killTweensOf(previous);previous.remove()}
 const wave=document.createElement('span')
 wave.className='splash';wave.setAttribute('aria-hidden','true')
 const diameter=Math.hypot(button.offsetWidth,button.offsetHeight)*2
 Object.assign(wave.style,{width:diameter+'px',left:x*100+'%',top:y*100+'%'})
 button.append(wave)
 gsap.fromTo(wave,{xPercent:-50,yPercent:-50,opacity:.6,scale:.025},{scale:1,opacity:0,duration:.56,ease:'power2.out',onComplete:()=>wave.remove()})
}
document.addEventListener('pointerdown',e=>{if(e.button===0)pressFeedback(e)})
document.addEventListener('keydown',e=>{if(!e.repeat&&['Enter',' '].includes(e.key))pressFeedback(e)})
window.addEventListener('blur',()=>closeMenus())

// Animate complete, unedited screens. Wait for decode before moving the old frame.
const shotTransitions=new Map()
function finishShot(img){
 const current=shotTransitions.get(img)
 if(!current)return
 shotTransitions.delete(img)
 current.animations.forEach(a=>a.cancel())
 current.old.remove()
 img.style.removeProperty('opacity')
}
function transitionShot(img,src,dir){
 const last=shotTransitions.get(img)
 const outgoing=last&&(!img.complete||img.naturalWidth===0||img.style.opacity==='0')?last.old:img
 const old=outgoing.cloneNode(false)
 finishShot(img)
 if(!canMove()||!dir||!outgoing.naturalWidth||outgoing.getAttribute('src')===src){img.src=src;return}
 old.removeAttribute('id');old.removeAttribute('style')
 // Preserve the outgoing crop while the next screenshot gets its own focal point.
 const focus=outgoing.style.getPropertyValue('--detail')
 if(focus)old.style.setProperty('--detail',focus)
 old.className='leavingShot';old.alt='';old.setAttribute('aria-hidden','true')
 img.before(old);img.style.opacity='0'
 const item={old,animations:[]}
 shotTransitions.set(img,item)
 const inTour=img===photo
 img.src=src
 const run=()=>{
  if(shotTransitions.get(img)!==item)return
  if(!canMove()||!img.naturalWidth){finishShot(img);return}
  img.style.removeProperty('opacity')
  // Keep directional depth in the full tour. The smaller module view
  // only needs a short cross-slide to keep dashboard text legible.
  const shape=(d,enter)=>inTour?
   'perspective(1550px) translate3d('+d*(enter?14:10)+'%,0,-36px) rotateY('+(-d*7)+'deg)':
   'translateX('+d*(enter?3:1.5)+'%)'
  const opts={duration:inTour?510:400,easing:'cubic-bezier(.21,.76,.21,1)',fill:'both'}
  const leave=old.animate([{opacity:1,transform:'none'},{opacity:0,transform:shape(-dir,false)}],opts)
  const arrive=img.animate([{opacity:0,transform:shape(dir,true)},{opacity:1,offset:.71},{opacity:1,transform:'none'}],opts)
  item.animations=[leave,arrive]
  arrive.onfinish=()=>{if(shotTransitions.get(img)===item)finishShot(img)}
 }
 img.decode().then(run,run)
}
function reveal(el,from,duration=.32,delay=0){
 if(!el||!canMove())return
 gsap.killTweensOf(el)
 gsap.fromTo(el,{opacity:.4,...from},{opacity:1,x:0,y:0,scale:1,rotationX:0,duration,delay,ease:'power3.out',clearProps:'transform,opacity'})
}
document.addEventListener('scenario',()=>{
 positionSelection(true)
 if(!canMove())return
 all('#flow .prompt,#flow .step,#flow .flowactions').forEach((el,i)=>reveal(el,{y:8},.31,i*.043))
})
document.addEventListener('decision',()=>{
 if(!canMove())return
 const row=$('#flow .step:last-of-type')
 reveal(row,{y:4},.26)
 const marker=row.querySelector('span')
 gsap.fromTo(marker,{scale:.58},{scale:1,duration:.42,ease:'back.out(2)',clearProps:'transform'})
 reveal($('.flowactions'),{y:5},.3,.04)
})
document.addEventListener('modulechange',()=>{
 if(!canMove())return
 reveal($('#useCase'),{y:7},.38,.04)
 reveal($('#roleLabel'),{y:4},.33,.025)
 reveal($('#chapterIndex'),{y:4},.32)
 reveal($('#details'),{y:5},.31,.09)
})
function alignThumb(animate){
 const tray=$('#frames'),active=tray.querySelector('[aria-pressed=true]')
 if(!active||!dialog.open)return
 const glow=tray.querySelector('.thumbGlow')||document.createElement('span')
 if(!glow.isConnected){
  glow.className='thumbGlow';glow.setAttribute('aria-hidden','true')
  tray.prepend(glow);animate=false
 }
 glide(glow,active.offsetLeft-2,active.offsetWidth+4,animate,.085)
}
new ResizeObserver(()=>alignThumb(false)).observe($('#frames'))
document.addEventListener('slidechange',()=>{
 alignThumb(true)
 if(!canMove())return
 reveal($('#slideText'),{y:6},.38)
 reveal($('#imageName'),{y:3},.3)
})
// The frame catches light at the rim only.
const stage=$('.moduleStage')
stage.addEventListener('pointermove',e=>{
 if(e.pointerType==='mouse'&&fine.matches&&canMove())reflect(stage,e,'rim')
},{passive:true})
function horizontalSwipe(surface,step){
 let swipe
 surface.addEventListener('pointerdown',e=>{
  swipe=e.pointerType==='touch'&&e.isPrimary&&!surface.classList.contains('zoomed')?{id:e.pointerId,x:e.clientX,y:e.clientY}:null
 })
 surface.addEventListener('pointercancel',()=>{swipe=null})
 surface.addEventListener('pointerup',e=>{
  if(!swipe||swipe.id!==e.pointerId)return
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y
  swipe=null
  if(Math.abs(dx)<38||Math.abs(dx)<1.5*Math.abs(dy))return
  step(dx<0?1:-1)
  const ignore=e=>{e.preventDefault();e.stopImmediatePropagation()}
  surface.addEventListener('click',ignore,{once:true,capture:true})
  setTimeout(()=>surface.removeEventListener('click',ignore,true),350)
 })
}
horizontalSwipe(scroller,dir=>{playback(false);stepSlide(dir)})
horizontalSwipe($('#enlarge'),dir=>stepModule(dir))
// One entrance per visual unit. No parent/child double reveals, no fades
// while scrolling away, and no replay after a locale or preference change.
const entrances = new IntersectionObserver(entries=>{
 for(const {isIntersecting,target,boundingClientRect} of entries){
  if(!isIntersecting)continue
  entrances.unobserve(target)
  if(!reduced.matches&&boundingClientRect.top>0&&!target.matches(':focus-within')){
   target.classList.add('arrived')
  }
 }
},{rootMargin:'0px 0px -24px 0px'})
all('main section .label, main section:not(.integrations) h2, .example, .landscape, .moduleStage, #company>div+div')
 .forEach(el=>entrances.observe(el))
reduced.addEventListener('change',()=>{
 if(reduced.matches){
  playback(false)
  for(const img of shotTransitions.keys())finishShot(img)
  all('.splash').forEach(el=>{window.gsap?.killTweensOf(el);el.remove()})
 }
 layout()
})
