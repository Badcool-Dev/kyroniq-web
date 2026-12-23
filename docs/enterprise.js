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
 let team=0,trust=0,rule=0,priority=0,mode=0,preferred=2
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
 let guideGroup=0
 function guideGroupChanged(n){
  guideGroup=n
  signal('guidegroup')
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
 // Show a routing decision using sample policies, without provider calls.
 function model(){
  const local=mode===2, vendor=$('#vendor')
  $('.vendors').hidden=local
  const destination=local?'Ollama':vendor.value
  const route=mode===0?'Ollama<i></i>':''
  $('#modelLine').innerHTML='<span class="kMark" aria-label="KYRONIQ" role="img"></span><i></i>'+route+toolIcon(local?13:10+vendor.selectedIndex)+destination
  $('#routeExplanation').innerHTML=line9(t('routeTitle'+mode),t('routeText'+mode).replace('{provider}',destination),['refresh-ccw','cloud','lock-keyhole'][mode])
 }
 $('#vendor').onchange=()=>{model();animate($('#modelLine'),4)}
 const plan=$('#demo')
 const timePreference=kyGlass.reel(t)
 let planTeam=-1,manual=false,returnHash=''
 function agenda(){
  const m=modules[planTeam],scope=t('who'+planTeam)
  $('#agendaText').innerHTML=[['05',t('first'),scope],['15',t('then'),copy.items[m][0]],['10',t('last'),[...titles(),t('both')][preferred]]].map(([time,label,sub])=>'<div class="agendaLine"><span>'+time+' <small>min</small></span><div><b>'+label+'</b><p>'+sub+'</p></div></div>').join('')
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
  if(el?.id==='adopt')preferred=priority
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
 $('#demoSystems').oninput=$('#demoGoal').oninput=()=>{manual=true;$('#briefStatus').textContent=''}
 $('#dismissDemo').onclick=()=>plan.close()
 plan.onclick=e=>{if(e.target===plan)plan.close()}
 plan.addEventListener('close',()=>{if(location.hash==='#demo')history.replaceState(null,'',returnHash||location.pathname+location.search)})
 function brief(){
  const lines=['KYRONIQ · '+t('plan'),t('who'+planTeam),$('#demoGoal').value,t('systems')+' — '+$('#demoSystems').value,t('modules')+' — '+copy.items[modules[planTeam]][0],t('wherePlan')+' — '+[...titles(),t('both')][preferred],t('measure')+' — '+t('metric'+planTeam)]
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
  makeRail('#guideGroups',[copy.platform,t('aiModules'),t('operations')],guideGroup,guideGroupChanged)
  kyGlass.faq();timePreference.refresh()
  log();matrix();deployment();model();changeTrust(trust,false)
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
 all('#solutions .row9,.landscape,#trust .row9,#trust .split9:first-of-type,#technical .row9,#company>div').forEach(el=>seen.observe(el))
 const lightSurfaces=all('.landscape,.slab9')
 const motionVisibility=new IntersectionObserver(entries=>{
  for(const entry of entries)entry.target.toggleAttribute('data-in-view',entry.isIntersecting)
 })
 for(const node of all('#world,#modelLine'))motionVisibility.observe(node)
 for(const surface of lightSurfaces)surface.addEventListener('pointermove',e=>{
  if(canMove()&&e.pointerType==='mouse')reflect(surface,e,'glass')
 },{passive:true})
})()
