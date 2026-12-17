import {useEffect,useRef,useState} from 'react'
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

export default function PdfInput({onText,onBusy}:{onBusy:(value:boolean)=>void;onText:(text:string)=>void}){
 const [busy,setBusy]=useState(false)
 const [message,status]=useState('')
 const picker=useRef<HTMLInputElement>(null)
 const cancel=useRef<AbortController|null>(null)
 useEffect(()=>()=>{cancel.current?.abort();onBusy(false)},[onBusy])
 async function read(file:File){
  onText('')
  if(!/\.pdf$/i.test(file.name)){status('PDF 파일을 선택하세요.');return}
  if(file.size>50*1024*1024){status('50MB 이하의 PDF를 선택하세요. 큰 파일은 나눠서 올려주세요.');return}
  const controller=new AbortController()
  cancel.current=controller
  const {signal}=controller
  setBusy(true);onBusy(true)
  status('PDF 여는 중…')
  try{
   const pdf=await import('pdfjs-dist')
   pdf.GlobalWorkerOptions.workerSrc=worker
   const data=await file.arrayBuffer()
   if(signal.aborted)return
   const task=pdf.getDocument({data,cMapUrl:import.meta.env.DEV?'/node_modules/pdfjs-dist/cmaps/':'/cmaps/',cMapPacked:true})
   const stop=()=>{void task.destroy().catch(()=>{})}
   signal.addEventListener('abort',stop,{once:true})
   try{
    const doc=await task.promise
    const pages:string[]=[],missing:number[]=[]
    for(let i=1;i<=doc.numPages;i++){
     if(signal.aborted)return
     status(i+' / '+doc.numPages+'쪽 읽는 중…')
     const page=await doc.getPage(i)
     const {items}=await page.getTextContent()
     let text='',y:number|undefined
     for(const item of items){
      if(!('str' in item))continue
      const next=item.transform[5]
      if(y!==undefined&&Math.abs(next-y)>Math.max(3,item.height*.55))text+='\n'
      text+=item.str+(item.hasEOL?'\n':'')
      y=item.hasEOL?undefined:next
     }
     page.cleanup()
     text=text.replace(/\u0000/g,'').trim()
     if(!/[가-힣a-zA-Z]{2}/.test(text))missing.push(i)
     pages.push(text)
    }
    if(signal.aborted)return
    if(missing.length===pages.length){status('읽을 수 있는 본문이 없습니다. 스캔본은 문자 인식(OCR) 후 다시 올리거나 본문을 붙여넣으세요.');return}
    onText(pages.join('\n\n').trim())
    status(file.name+' · 총 '+pages.length+'쪽'+(missing.length?' · '+missing.join(', ')+'쪽은 글자가 없거나 부족합니다. 원문을 확인하세요.':' · 표와 금액을 확인한 뒤 분석하세요.'))
   }finally{
    signal.removeEventListener('abort',stop)
    if(!signal.aborted)stop()
   }
  }catch(e){
   if(!signal.aborted)status(e instanceof Error&&e.name==='PasswordException'?'암호가 걸린 PDF입니다. 암호를 해제한 파일을 선택하세요.':'PDF를 읽지 못했습니다. 파일을 확인하거나 본문을 붙여넣으세요.')
  }finally{
   if(!signal.aborted){setBusy(false);onBusy(false)}
  }
 }
 return <>
 <button type="button" className="more" disabled={busy} onClick={()=>picker.current?.click()}>PDF 파일 선택</button>
 <input ref={picker} hidden type="file" accept=".pdf,application/pdf" aria-label="PDF 파일" onChange={e=>{
  const file=e.target.files?.[0]
  e.target.value=''
  if(file)void read(file)
 }}/>
 <p role="status">{message||'글자를 선택할 수 있는 PDF · 최대 50MB'}</p>
 </>
}
