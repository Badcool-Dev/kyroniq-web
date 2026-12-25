import { PrimaryNav } from '@/components/header/PrimaryNav'
import { useState, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { createPortal } from 'react-dom'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassPopupAnchor, GlassPopupSurface, useGlassPopup } from '@/components/liquid-glass/glass-popup'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent, GlassAccordionClose } from '@/components/liquid-glass/glass-accordion'

type Pair = [string,string]
declare const kySite: { asset: (name:string)=>string }
declare const lang: 'en' | 'el' | 'bg', mod: number, decision: number
declare const copy: {items: Pair[], faq: Pair[], modules:string, guard:string, close:string, reset:string}
declare function chooseModule(index:number):void
declare function applyDecision(value:number):void
const id = (name:string) => document.getElementById(name)!
const words = {
 en:['Deploy','Deploying…','Deployed','Simulation only. No resources will be created.','Slide to approve','Approving…','Approved','Preview deployment','Cloud provider'],
 el:['Εγκατάσταση','Εγκατάσταση…','Ολοκληρώθηκε','Προσομοίωση χωρίς δημιουργία πόρων.','Σύρετε για έγκριση','Έγκριση…','Εγκρίθηκε','Δοκιμή εγκατάστασης','Πάροχος cloud'],
 bg:['Внедри','Внедряване…','Внедрено','Симулация без създаване на ресурси.','Плъзнете за одобрение','Одобряване…','Одобрено','Тестово внедряване','Облачен доставчик']
}
const wait = (ms:number) => new Promise<void>(done=>setTimeout(done,ms))
function Example({host}:{host:string}){
 const w = words[lang]
 const [run,setRun] = useState(0)
 const [done,setDone] = useState(false)
 const ready=useRef(true)
 useLayoutEffect(()=>()=>{ready.current=false},[])
 return <div className="tryDeploy">
   <div><strong>{w[7]} · {host}</strong><p id="demoOnly">{w[3]}</p></div>
   <div className="deployRow">
    <GlassActionButton size="lg" material="tinted" className="deployButton bg-[#1458e0] text-white"
     aria-describedby="demoOnly" resetKey={run} pendingLabel={w[1]} successLabel={w[2]}
     onAction={async()=>{await wait(1400);if(ready.current)setDone(true)}}>
     {w[0]}
    </GlassActionButton>
    {done&&<button type="button" className="again" onClick={()=>{setDone(false);setRun(run+1);id('deployExample').querySelector('button')?.focus({preventScroll:true})}}>{copy.reset}</button>}
   </div>
 </div>
}
function Approval({mount}:{mount:HTMLElement}){
 const w=words[lang]
 const alive=useRef(true)
 useLayoutEffect(()=>{
   const fallback=mount.parentElement!.querySelector<HTMLButtonElement>('button[value="1"]')!
   fallback.hidden=true
   return ()=>{alive.current=false;fallback.hidden=false}
 },[mount])
 async function approve(){
   const row=mount.parentElement!
   const decline=row.querySelector<HTMLButtonElement>('button[value="-1"]')!
   decline.disabled=true
   await wait(680)
   // Keep the kit's success state visible before showing the audit record.
   // Changing examples/language removes this mount and cancels its decision.
   if(!alive.current||!mount.isConnected)return
   setTimeout(()=>{
     if(!alive.current||!mount.isConnected||decision!==0)return
     applyDecision(1)
   },700)
 }
 return <GlassSlideToConfirm onConfirm={approve} pendingLabel={w[5]} successLabel={w[6]} mirror
   size="md" shimmer={false} className="approvalRail" fillClassName="bg-[#1a74ef] text-white">{w[4]}</GlassSlideToConfirm>
}
function Provider(){
 const select=id('vendor') as HTMLSelectElement
 const [value,setValue]=useState(select.value)
 const options=Array.from(select.options, o=>({value:o.value,label:o.text}))
 return <GlassSelect label={select.labels?.[0]?.querySelector('span')?.textContent||words[lang][8]}
   className="vendorField" options={options} value={value}
   onValueChange={v=>{if(!v)return;select.value=v;setValue(v);select.dispatchEvent(new Event('change',{bubbles:true}))}}/>
}
declare const moduleTopics: ReadonlyArray<{icon:string}>
// Keep the lens, spring and rim light. A moving reflection of nearby
// dashboard content adds little on these already tinted panels.
const panelOptics={mirror:0}
function Panels({modules=false}:{modules?:boolean}){
 const [faq,setFaq]=useState(['0'])
 const entries=modules?copy.items:copy.faq
 const open=modules?[String(mod)]:faq
 function change(next:string[]){
   if(modules){ if(next.length)chooseModule(Number(next[0])) }
   else setFaq(next)
 }
 return <GlassAccordion className="kyAccordion" tint={.21} blur={3} optics={panelOptics} value={open}
   onValueChange={change} collapsible={!modules}>
    <GlassAccordionList className="kyList" aria-label={modules?copy.modules:copy.guard}>
     {entries.map(([title,text],i)=><GlassAccordionItem key={i} value={String(i)} className="kyItem">
       <GlassAccordionTrigger className="kyTrigger">{title}</GlassAccordionTrigger>
       <GlassAccordionContent className="kyAnswer">
        <div className="kyTitle">{modules&&<svg aria-hidden><use href={kySite.asset('ui.svg#i-'+moduleTopics[i].icon)}/></svg>}<strong>{title}</strong></div>
        <p>{text}</p>
        {!modules&&open.includes(String(i))&&<GlassAccordionClose className="closeAnswer" aria-label={copy.close}/>}
       </GlassAccordionContent>
     </GlassAccordionItem>)}
    </GlassAccordionList>
 </GlassAccordion>
}

// Use the original language links for both static and in-page language changes.
function Navigation({button}:{button:HTMLButtonElement}){
 const panel=button.nextElementSibling as HTMLElement
 const [active,setActive]=useState(false)
 useLayoutEffect(()=>{
   const desktop=matchMedia('(min-width:981px)')
   const list=document.createElement('div')
   list.setAttribute('data-glass-list','')
   const labels=Array.from(button.children).filter(el=>!el.matches('canvas,style'))
   labels.forEach(label=>button.append(label))
   Array.from(panel.querySelectorAll<HTMLElement>('a,button')).forEach((el,i)=>{
     el.setAttribute('data-glass-item','')
     el.style.setProperty('--glass-i',String(i))
     list.append(el)
   })
   panel.append(list)
   button.setAttribute('data-glass-host','')
   panel.setAttribute('data-glass-popup','')
   panel.setAttribute('data-glass-skip','')
   panel.dataset.side='bottom'
   let timer=0,exit=0,opened=false
   const prepare=()=>{clearTimeout(timer);setActive(true)}
   const retire=()=>{
     if(opened)return
     clearTimeout(timer)
     timer=window.setTimeout(()=>{
       if(!opened)setActive(false)
     },550)
   }
   const sync=()=>{
     const show=button.getAttribute('aria-expanded')==='true'
     if(show===opened)return
     opened=show
     clearTimeout(timer)
     clearTimeout(exit)
     panel.inert=!show
     panel.toggleAttribute('data-open',show)
     panel.toggleAttribute('data-closed',!show)
     const closing=!show&&(desktop.matches||button.classList.contains('lang'))&&!matchMedia('(prefers-reduced-motion: reduce)').matches
     panel.toggleAttribute('data-ending-style',closing)
     if(closing)exit=window.setTimeout(()=>panel.removeAttribute('data-ending-style'),panel.hasAttribute('data-glass-off')?185:500)
     if(show)prepare()
     else retire()
   }
   button.addEventListener('pointerenter',prepare)
   button.addEventListener('focus',prepare)
   button.addEventListener('pointerleave',retire)
   button.addEventListener('blur',retire)
   const observer=new MutationObserver(sync)
   observer.observe(button,{attributes:true,attributeFilter:['aria-expanded']})
   sync()
   return ()=>{
     observer.disconnect();clearTimeout(timer);clearTimeout(exit)
     button.removeEventListener('pointerenter',prepare)
     button.removeEventListener('focus',prepare)
     button.removeEventListener('pointerleave',retire)
     button.removeEventListener('blur',retire)
   }
 },[button,panel])
 // Only an active dropdown needs the kit's two live canvas layers and
 // scroll listeners. Keep the semantic button and links mounted throughout.
 return active?<MenuGlass button={button} panel={panel}/>:null
}
function MenuGlass({button,panel}:{button:HTMLButtonElement;panel:HTMLElement}){
 const popup=useGlassPopup({opening:'stretch'})
 return <>{createPortal(<GlassPopupAnchor popup={popup}/>,button)}
           {createPortal(<GlassPopupSurface popup={popup}/>,panel)}</>
}

function insert(element:HTMLElement,node:ReactNode,alt?:HTMLElement){
 element.hidden=false
 if(alt)alt.hidden=true
 const root=createRoot(element)
 root.render(node)
 return root
}
const primaryHost=document.createElement('div')
primaryHost.id='primaryNav'
id('navigation').append(primaryHost)
insert(primaryHost,<PrimaryNav sprite={kySite.asset('ui.svg')}/>)
const languageHost=document.createElement('div')
document.body.append(languageHost)
insert(languageHost,<Navigation button={document.querySelector<HTMLButtonElement>('header button.lang')!}/>)
const groups=insert(id('moduleChoices'),<Panels key={lang} modules/>,id('modules'))
const faq=insert(id('securityQuestions'),<Panels/>,id('faqs'))
const provider=insert(id('providerChoice'),<Provider/>,id('vendor').parentElement!)
const deploy=createRoot(id('deployExample'))
function changeHost(){
 const host=id('deployExample').dataset.host!
 deploy.render(<Example key={lang+host} host={host}/>)
}
let slideRoot:ReturnType<typeof createRoot>|undefined
function syncFlow(){
 slideRoot?.unmount()
 slideRoot=undefined
 if(decision!==0)return
 const group=document.querySelector<HTMLElement>('#flow .flowactions')!
 const holder=document.createElement('div')
 holder.className='slideApproval'
 group.prepend(holder)
 slideRoot=insert(holder,<Approval mount={holder}/>)
}
document.addEventListener('localechange',()=>{
 groups.render(<Panels key={lang} modules/>)
 faq.render(<Panels key={lang}/>)
 provider.render(<Provider key={lang}/>)
})
document.addEventListener('modulechange',()=>groups.render(<Panels key={lang} modules/>))
document.addEventListener('hostchange',changeHost)
document.addEventListener('flowpaint',syncFlow)
changeHost()
syncFlow()
