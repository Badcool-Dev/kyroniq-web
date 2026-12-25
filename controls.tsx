import { PrimaryNav } from '@/components/header/PrimaryNav'
import { useState, useLayoutEffect, useRef, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { LanguageMenu } from '@/components/header/MenuGlass'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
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
   // The fallback can receive focus on Try again before React commits.
   const restore = document.activeElement === fallback
   fallback.hidden=true
   if(restore) mount.querySelector<HTMLElement>('[role="slider"]')?.focus({preventScroll:true})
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
 return <GlassSlideToConfirm onConfirm={approve} pendingLabel={w[5]} successLabel={w[6]}
   size="md" shimmer={false} className="approvalRail" fillClassName="bg-[#1466df] text-white">{w[4]}</GlassSlideToConfirm>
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
insert(languageHost,<LanguageMenu button={document.querySelector<HTMLButtonElement>('header button.lang')!}/>)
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
