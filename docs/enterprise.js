// Local, illustrative scenarios. All vendor links require a user action.
;(()=>{
 const t=k=>buyerWords[k]?.[{en:0,el:1,bg:2}[lang]]??copy[k]??k
 const icon=n=>'<svg aria-hidden="true"><use href="ui.svg#i-'+n+'"/></svg>'
 const modules=[2,4,3,1,0,2,4,1,4,5]
 const connectors=['ERP · Power BI · SQL Server','Microsoft 365 · ERP · Entra ID','Teams · Entra ID','Microsoft 365 · Teams · SharePoint','Zammad · Active Directory · FortiGate','ERP · Power BI','SharePoint · Microsoft 365','Teams · SharePoint','Ollama · Active Directory','Entra ID · Ollama · OpenAI']
 const artIcons=['boxes','file-check-2','users','inbox','monitor-check','chart-no-axes-combined','settings-2','building-2','shield','globe']
 const trustIDs=['control','hosting','models'],panels=['securityPanel','deploymentPanel','modelPanel']
 const animate=(node,d=10)=>{if(!canMove())return
  node.getAnimations().forEach(x=>x.cancel())
  node.animate([{opacity:.38,transform:'translateY('+d+'px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.16,.76,.19,1)'})
 }
 const formats=new Map()
 function fmt(n,d,currency){
  const key=lang+d+currency
  if(!formats.has(key))formats.set(key,new Intl.NumberFormat({en:'en-IE',el:'el-GR',bg:'bg-BG'}[lang],{
   style:currency?'currency':'decimal',currency:'EUR',minimumFractionDigits:0,maximumFractionDigits:d
  }))
  return formats.get(key).format(n)
 }
 const money=(n,d=0)=>fmt(n,d,true)
 const count9=(n,d=1)=>fmt(n,d,false)
 let team=0,trust=0,rule=0,priority=0,mode=0,preferred=2,apiSpend=0
 const last=[0,6],scope=()=>Number(team>=6)
 function syncRail(el,n,move=true){
  const buttons=el.querySelectorAll('button')
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
  kyGlass.place(el,buttons[n],move)
 }
 function makeRail(id,labels,n,fn,icons=[]){
  const el=$(id)
  el.innerHTML='<span class="lens9" aria-hidden="true"></span>'+labels.map((v,i)=>'<button type="button" value="'+i+'">'+(icons[i]?icon(icons[i]):'')+v+'</button>').join('')
  syncRail(el,n,false)
  el.onclick=e=>{
   const hit=e.target.closest('button')
   if(!hit||hit.getAttribute('aria-pressed')==='true')return
   syncRail(el,+hit.value);fn(+hit.value)
  }
  el.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||!e.target.matches('button'))return
   const list=el.querySelectorAll('button'),l=list.length,idx=+e.target.value
   const next={ArrowLeft:(idx+l-1)%l,ArrowRight:(idx+1)%l,ArrowUp:(idx+l-1)%l,ArrowDown:(idx+1)%l,Home:0,End:l-1}[e.key]
   if(next==null)return
   e.preventDefault();list[next].focus({preventScroll:true});list[next].click()
  }
 }
 const rails=all('.rail9,#teams,#policies,#priorities')
 const align=(list=rails)=>list.forEach(el=>{
  const hit=el.querySelector('button[aria-pressed=true]')
  if(hit)syncRail(el,+hit.value,false)
 })
 const observer=new ResizeObserver(entries=>align(entries.map(e=>e.target)))
 rails.forEach(el=>{observer.observe(el);kyGlass.bindRail(el)})
 document.fonts.ready.then(()=>align())
 function sceneText(move=true){
  const i=team,idx=modules[i]
  last[scope()]=i
  $('#sceneCopy').innerHTML='<h3>'+t('title'+i)+'</h3><p>'+t('story'+i)+'</p><div class="measure">'+icon('timer')+'<span><b>'+t('measure')+'</b>'+t('metric'+i)+'</span></div>'
  $('#sceneModule').textContent=copy.items[idx][0]
  $('#sceneTools').textContent=connectors[i]
  $('#tailored').textContent=t('tailor')+' · '+t('who'+i)
  const world=$('#world')
  world.innerHTML=district(i)
  if(move&&canMove()){
   animate($('#sceneCopy'))
   world.querySelector('svg').animate([{transform:'translateY(14px) scale(.92)',opacity:.16},{transform:'none',opacity:1}],{duration:690,easing:'cubic-bezier(.18,.79,.18,1)'})
   animate($('.sceneLegend'),3)
  }
 }
 function group(index,move=true){
  team=last[index];const start=index?6:0
  makeRail('#teams',Array.from({length:index?4:6},(_,i)=>t('who'+(start+i))),team-start,n=>{team=start+n;sceneText()},artIcons.slice(start))
  sceneText(move)
 }
 all('[data-scope]').forEach(a=>a.onclick=()=>{const i=+a.dataset.scope;syncRail($('#scope'),i);group(i)})
 $('#sceneShot').onclick=()=>showImage(modules[team],false,moduleOrder)
 function line9(label,body,ico){
  return '<div class="rowFact">'+(ico?icon(ico):'')+'<div><b>'+label+'</b><p>'+body+'</p></div></div>'
 }
 function log(){
  $('#log').innerHTML='<h4>'+t('action'+rule)+'</h4>'+line9(t('identity'),t('actor'+rule),'fingerprint')+line9(t('policy'),t('check'+rule),'lock-keyhole')+line9(t('audit'),t('record'+rule),'history')+'<span class="status9 s'+rule+'">'+icon(rule===2?'timer':'shield-check')+t('status'+rule)+'</span>'
  animate($('#log'),6)
 }
 const titles=()=>[copy.hosted,copy.local]
 const factors=[['base','infra','server'],['prepare','prep','network'],['operate','ops','settings-2']]
 function deployment(){
  $('#configuration').innerHTML='<div class="meta9">'+icon(priority?'server':'cloud')+t('fit')+'</div><h4>'+titles()[priority]+'</h4>'+factors.map(([title,k,ic])=>line9(t(title),t(k+priority),ic)).join('')+'<a class="btn light" href="#demo" aria-haspopup="dialog" id="adopt">'+t('usePlan')+'</a>'
  $('#deployExample').dataset.host=titles()[priority]
  signal('hostchange')
  animate($('#configuration'))
 }
 function matrix(){
  $('#compareTable').innerHTML='<table><thead><tr><th>'+copy.deployment+'</th>'+titles().map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+factors.map(([l,k])=>'<tr><th scope="row">'+t(l)+'</th><td>'+t(k+0)+'</td><td>'+t(k+1)+'</td></tr>').join('')+'</tbody></table><p>'+t('common')+'</p>'
 }
 function changeTrust(n,move=true){
  trust=n;panels.forEach((p,i)=>$('#'+p).hidden=n!==i)
  syncRail($('#trustNav'),n,move);syncRail($('#traceNav'),rule,false)
  if(move)animate($('#'+panels[n]))
 }
 const simSpec={calls:[20000,100000000,1],unit:[12,100000,.01],fallback:[25,100,1],budget:[100,10000000,.01]}
 const valueSpec={volume:[1200,10000000,1],saved:[6,1440,.1],hour:[25,100000,.01],running:[800,100000000,.01],setup:[3500,100000000,.01]}
 function fields(id,spec,change){
  const box=$(id)
  box.innerHTML=Object.entries(spec).map(([k,[def,max,step]])=>'<div class="input9 tune"><label data-v="'+k+'" id="label-'+k+'" for="n-'+k+'"></label><input id="n-'+k+'" type="number" inputmode="'+(step===1?'numeric':'decimal')+'" min="0" max="'+max+'" step="'+step+'" required value="'+def+'"><small hidden>0 – '+max+'</small></div>').join('')
  Object.keys(spec).forEach(k=>kyGlass.slider(k,change))
 }
 function read(spec){
  const data={}
  let ok=true
  for(const key of Object.keys(spec)){
   const input=$('#n-'+key),valid=input.disabled||input.validity.valid
   input.setAttribute('aria-invalid',String(!valid));input.nextElementSibling.hidden=valid
   if(!valid)ok=false
   data[key]=input.valueAsNumber
  }
  return ok?data:null
 }
 const profiles=new Map()
 let provider='OpenAI'
 function model(){
  const label=mode===2?'Ollama':$('#vendor').value
  $('.vendors').hidden=mode===2
  for(const k of ['unit','fallback','budget']){
   const x=$('#n-'+k)
   x.disabled=mode===2||k==='fallback'&&mode===1
   x.parentElement.hidden=x.disabled
   x.parentElement.querySelector('[type=range]').disabled=x.disabled
  }
  const route=(mode===0?t('mode0')+'<i></i>':'')+toolIcon(mode===2?13:10+$('#vendor').selectedIndex)+label
  $('#modelLine').innerHTML='<span class="kMark"></span><i></i>'+route
  const p=read(simSpec),target=$('#budgetRead')
  if(!p){target.textContent=t('invalid');apiSpend=null;calculator();return}
  const paid=mode===2?0:mode===1?p.calls:Math.round(p.calls*p.fallback/100)
  const spend=mode===2?0:Math.round(paid*p.unit/10)/100
  apiSpend=spend;calculator()
  const ratio=p.budget?Math.min(spend/p.budget,1):spend?1:0
  target.classList.toggle('over',spend>p.budget)
  if(!target.querySelector('strong'))target.innerHTML='<strong></strong><p></p><div class="meter9"><i></i></div><b></b>'
  kyGlass.number(target.querySelector('strong'),money(spend,2),spend)
  target.querySelector('p').textContent=count9(paid)+' '+t('paid')
  target.querySelector('.meter9').hidden=mode===2
  target.querySelector('i').style.width=ratio*100+'%'
  target.querySelector('b').textContent=mode===2?t('offline'):t(spend>p.budget?'over':'within')+' · '+money(p.budget,2)
 }
 function estimate(v){
  const hours=v.volume*v.saved*12/60,gross=hours*v.hour,monthly=v.running+(v.api||0)
  const cost=monthly*12+v.setup,net=gross-cost
  const benefit=gross/12-monthly
  return {hours,gross,cost,net,roi:cost?net/cost*100:null,months:benefit>0?v.setup/benefit:null}
 }
 function result(v){
  return [money(v.net,2),money(v.gross,2),money(v.cost,2),count9(v.hours),v.roi===null?'—':count9(v.roi)+'%',v.months===null?t('never'):v.months>0&&v.months<0.1?'<0.1':count9(v.months)]
 }
 const outcomeKeys=['net','gross','cost','capacity','ROI','payback']
 const inputKeys=[...Object.keys(valueSpec),'api']
 function inputs(){
  const p=read(valueSpec)
  if(!p||($('#includeCost').checked&&apiSpend===null))return null
  return {...p,api:$('#includeCost').checked?apiSpend:0}
 }
 // One time-based follower drives every figure, both meters and the mobile
 // readout. Retarget the current frame so fast reversals never queue up.
 const panel=$('.outlook'),total=$('#net')
 const bars=$('#balanceGraph'),stats=$('#indicators')
 bars.innerHTML='<div><p><span></span><b></b></p><div class="meter9"><i></i></div></div>'.repeat(2)
 stats.innerHTML='<div><span></span><b></b></div>'.repeat(3)
 const rowLabels=[...bars.querySelectorAll('span'),...stats.querySelectorAll('span')]
 const amounts=[total,...bars.querySelectorAll('b'),...stats.querySelectorAll('b')]
 const fills=Array.from(bars.querySelectorAll('i'))
 let display=null,goal=null,frameId=0,previous=0,started=0,retarget=0,gap=0,locale=''
 function paint(v,done){
  panel.classList.toggle('loss',v.net<0)
  const values=result(v)
  if(!done){
   // Keep the decimal point stable when moving between whole-euro values.
   for(const [i,key] of ['net','gross','cost'].entries()){
    if(Number.isInteger(goal[key]))values[i]=money(Math.round(v[key])||0)
   }
   // Avoid flashing extreme ratios while a denominator is crossing zero.
   if(v.months>120&&!(goal.months>120))values[5]='>120'
   if(goal.roi===null)values[4]='—'
  }
  values.forEach((s,i)=>{if(amounts[i].textContent!==s)amounts[i].textContent=s})
  const max=Math.max(v.gross,v.cost,1)
  fills[0].style.transform='scaleX('+v.gross/max+')'
  fills[1].style.transform='scaleX('+v.cost/max+')'
  kyGlass.showInputs(v,done);kyGlass.mirrorTotal(values[0])
 }
 function finish(){
  cancelAnimationFrame(frameId);frameId=0
  display=goal
  if(goal)paint(goal,true)
  else kyGlass.showInputs(null,true)
  total.removeAttribute('aria-busy')
 }
 function step(now){
  const elapsed=Math.max(0,now-retarget)
  const dt=clamp((now-previous)/1000,0,.033)
  previous=now
  if(!canMove()||document.hidden||elapsed>1480||gap<1e-7||gap<.00012&&elapsed>560){
   finish();return
  }
  const speed=1.22*(1-Math.exp(-Math.max(0,now-started)/64))
  const alpha=Math.min(1-Math.exp(-dt/.133),speed*dt/gap)
  gap*=1-alpha
  for(const key of inputKeys)display[key]+=(goal[key]-display[key])*alpha
  // Keep the payback threshold and the ROI consistent with this frame's totals.
  Object.assign(display,estimate(display))
  paint(display,false)
  frameId=requestAnimationFrame(step)
 }
 function calculator(){
  const p=inputs(),status=$('#net')
  $('#apiFee').textContent=apiSpend===null?'—':money(apiSpend,2)
  $('#includeCost').disabled=apiSpend===null&&!$('#includeCost').checked
  $('[data-v="running"]').textContent=t($('#includeCost').checked?'baseSpend':'running')
  $('.outlook').classList.toggle('invalid',!p)
  for(const id of ['#balanceGraph','#indicators','#discuss'])$(id).hidden=!p
  if(!p){goal=null;finish();status.textContent=t('invalid');return}
  const translated=lang!==locale
  if(translated){rowLabels.forEach((el,i)=>el.textContent=t(outcomeKeys[i+1]));locale=lang}
  goal={...p,...estimate(p)}
  gap=display?kyGlass.distance(display,goal):0
  if(!gap||!canMove()||translated||document.hidden){finish();return}
  retarget=performance.now()
  if(!frameId){
   display={...display}
   previous=started=retarget
   status.setAttribute('aria-busy','true')
   frameId=requestAnimationFrame(step)
  }
  kyGlass.showInputs(display,false)
 }
 reduced.addEventListener('change',()=>{if(reduced.matches&&frameId)finish()})
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&frameId)finish()})
 fields('#simInputs',simSpec,model);fields('#roiInputs',valueSpec,calculator)
 $('#vendor').onchange=e=>{
  profiles.set(provider,[$('#n-unit').value,$('#modelName').value])
  provider=e.target.value
  const [rate,name]=profiles.get(provider)||[simSpec.unit[0],'']
  $('#n-unit').value=rate;$('#modelName').value=name;kyGlass.sync('unit');model()
 }
 $('#includeCost').onchange=calculator
 $('#restore').onclick=()=>{for(const key in valueSpec){$('#n-'+key).value=valueSpec[key][0];kyGlass.sync(key,true)}$('#includeCost').checked=false;calculator()}
 const plan=$('#demo')
 const timePreference=kyGlass.reel(t)
 let planTeam=-1,manual=false,returnHash=''
 function agenda(){
  const m=modules[planTeam],scope=t('who'+planTeam)
  $('#agendaText').innerHTML=[['05',t('first'),scope],['15',t('then'),copy.items[m][0]],['10',t('last'),[...titles(),t('both')][preferred]]].map(([time,label,sub])=>'<div class="agendaLine"><span>'+time+' <small>min</small></span><div><b>'+label+'</b><p>'+sub+'</p></div></div>').join('')
  if($('#addRoi').checked)$('#agendaText').innerHTML+='<p class="agendaROI">'+t('net')+' · '+result(estimate(inputs()))[0]+'</p>'
  $('#briefStatus').textContent=''
 }
 function planFor(i){
  if(planTeam!==i||!manual){
   $('#demoSystems').value=connectors[i]
   $('#demoGoal').value=t('title'+i)+' '+t('story'+i)
   manual=false
  }
  planTeam=i;$('#demoWho').value=i;$('#demoHost').value=preferred;agenda()
 }
 function demo(el){
  if(plan.open)return
  if(frameId)finish()
  if(el?.id==='adopt')preferred=priority
  if(el?.id==='discuss')$('#addRoi').checked=true
  $('#addRoi').disabled=!inputs()
  if($('#addRoi').disabled)$('#addRoi').checked=false
  $('#demoWho').innerHTML=Array.from({length:10},(_,i)=>'<option value="'+i+'">'+t('who'+i)+'</option>').join('')
  $('#demoHost').innerHTML=[...titles(),t('both')].map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')
  $('#continueDemo').href=lang==='el'?'https://kyroniq.ai/demo':url('demo')
  planFor(el?.id==='tailored'||planTeam<0||!manual?team:planTeam)
  returnHash=location.hash==='#demo'?'':location.hash
  if(location.hash!=='#demo')history.replaceState(null,'','#demo')
  timePreference.refresh()
  plan.showModal();plan.scrollTop=0;$('#dismissDemo').focus({preventScroll:true})
  animate($('.planner'))
 }
 $('#demoWho').onchange=e=>{
  team=+e.target.value;last[scope()]=team
  syncRail($('#scope'),scope(),false);group(scope(),false);planFor(team)
 }
 $('#demoHost').onchange=e=>{preferred=+e.target.value;agenda()}
 $('#addRoi').onchange=agenda
 $('#demoSystems').oninput=$('#demoGoal').oninput=()=>{manual=true;$('#briefStatus').textContent=''}
 $('#dismissDemo').onclick=()=>plan.close()
 plan.onclick=e=>{if(e.target===plan)plan.close()}
 plan.addEventListener('close',()=>{if(location.hash==='#demo')history.replaceState(null,'',returnHash||location.pathname+location.search)})
 function brief(){
  const lines=['KYRONIQ · '+t('plan'),t('who'+planTeam),$('#demoGoal').value,t('systems')+' — '+$('#demoSystems').value,t('modules')+' — '+copy.items[modules[planTeam]][0],t('wherePlan')+' — '+[...titles(),t('both')][preferred],t('measure')+' — '+t('metric'+planTeam)]
  if($('#addRoi').checked){
   const data=inputs()
   if(data){
    const show=result(estimate(data))
    lines.push('',t('calculator'),t('terms'),...Object.entries(data).filter(([k])=>k!=='api').map(([k,v])=>t(k==='running'&&$('#includeCost').checked?'baseSpend':k)+' — '+count9(v,2)))
    if($('#includeCost').checked){
     lines.push('Model Center — '+[t('mode0'),t('mode1'),t('status0')][mode]+' · '+(mode===2?'Ollama':[provider,$('#modelName').value].filter(Boolean).join(' · ')))
     for(const [key,value] of Object.entries(read(simSpec)))if(!$('#n-'+key).disabled)lines.push(t(key)+' — '+count9(value,2))
     lines.push(t('rate')+' — '+money(data.api,2))
    }
    lines.push(...outcomeKeys.map((k,i)=>t(k)+' — '+show[i]))
   }
  }
  if(timePreference.value())lines.push('',t('wish')+' — '+timePreference.value(),t('timeNote'))
  return lines.join('\n')
 }
 $('#copyBrief').onclick=async()=>{
  try{await navigator.clipboard.writeText(brief());$('#briefStatus').textContent=t('copied')}
  catch{$('#briefStatus').textContent=t('blocked')}
 }
 $('#saveBrief').onclick=()=>{
  const link=document.createElement('a')
  link.download='KYRONIQ-'+lang+'.txt';link.href=URL.createObjectURL(new Blob(['\ufeff'+brief()],{type:'text/plain;charset=utf-8'}))
  link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000)
 }
 function init(){
  all('[data-v]').forEach(el=>el.textContent=t(el.dataset.v))
  all('[data-name]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.name)))
  $('#dismissDemo').setAttribute('aria-label',copy.close)
  makeRail('#scope',[t('teams'),t('sectors')],scope(),group);group(scope(),false)
  makeRail('#trustNav',[copy.security,copy.deployment,'Model Center'],trust,n=>{
   changeTrust(n);history.replaceState(null,'','#'+trustIDs[n])
  })
  makeRail('#traceNav',[0,1,2].map(n=>t('trace'+n)),rule,n=>{rule=n;log()})
  makeRail('#priorities',[t('choice0'),t('choice1')],priority,n=>{priority=n;preferred=n;deployment()},['cloud','server'])
  makeRail('#policies',[t('mode0'),t('mode1'),t('status0')],mode,n=>{mode=n;model();animate($('#modelLine'),4)},['layers','cloud','server'])
  kyGlass.faq();timePreference.refresh()
  log();matrix();deployment();model();calculator();changeTrust(trust,false)
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a')
  if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  if(a.getAttribute('href')==='#demo'){e.preventDefault();demo(a);return}
  const index=trustIDs.indexOf(a.getAttribute('href')?.slice(1))
  if(index>=0)changeTrust(index)
 })
 function route9(){
  const hash=location.hash.slice(1)
  if(hash==='demo'){demo();return}
  if(plan.open)plan.close()
  const i=trustIDs.indexOf(hash)
  if(i>=0&&i!==trust)changeTrust(i)
 }
 document.addEventListener('localechange',init)
 window.addEventListener('hashchange',route9)
 init();route9()
 const seen=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
   seen.unobserve(entry.target)
   if(canMove())gsap.from(entry.target,{opacity:.42,y:17,duration:.72,ease:'power3.out',clearProps:'transform,opacity'})
  }
 },{threshold:.035})
 all('#solutions .row9,.landscape,#trust .row9,#trust .split9:first-of-type,.ledger,#company>div').forEach(el=>seen.observe(el))
 const lightSurfaces=all('.landscape,.slab9,.outlook')
 const motionVisibility=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.toggleAttribute('data-in-view',entry.isIntersecting)
 })
 for(const node of all('#world,#modelLine'))motionVisibility.observe(node)
 for(const surface of lightSurfaces)surface.addEventListener('pointermove',e=>{
  if(canMove()&&e.pointerType==='mouse')reflect(surface,e,'glass')
 },{passive:true})
})()
