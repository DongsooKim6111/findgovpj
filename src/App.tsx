import PdfInput from './PdfInput'
import {useEffect, useRef, useState} from 'react'
import Analysis, {parse} from './Analysis'
import {notices} from './data/notices'
import NoticePage from './pages/NoticePage'

const prefix='findgovpj:notice:'
type Entry={id:string; title:string; date:string; raw:string}

const trashKey=(href:string)=>'findgovpj:trash:'+href
function load(){
 const trash=new Set<string>()
 const entries:Entry[]=[]
 try{
  for(const key of Object.keys(localStorage)){
   if(key.startsWith(trashKey('')))trash.add(key.slice(trashKey('').length))
   if(!key.startsWith(prefix)) continue
   try{
    const item=JSON.parse(localStorage.getItem(key) || 'null')
    if(item && prefix+item.id===key && ['raw','title','date'].every(k=>typeof item[k]==='string')) entries.push(item)
   }catch{continue}
  }
 }catch{return {trash,entries,error:true}}
 return {trash,entries:entries.sort((a,b)=>b.date.localeCompare(a.date)),error:false}
}

export default function App(){
 const [hash,route]=useState(location.hash)
 const [archive,refresh]=useState(load)
 useEffect(()=>{
  function navigate(){route(location.hash);window.scrollTo(0,0)}
  function sync(){refresh(load())}
  window.addEventListener('hashchange',navigate)
  window.addEventListener('storage',sync)
  return ()=>{window.removeEventListener('hashchange',navigate);window.removeEventListener('storage',sync)}
 },[])
 const notice=notices.find(n=>hash==='#/notice/'+n.id)
 if(notice&&!archive.trash.has(hash))return <NoticePage notice={notice}/>
 if(hash==='#/analysis'&&!archive.trash.has(hash))return <Analysis data={null}/>
 const current=archive.entries.find(e=>hash==='#/analysis/'+e.id)
 if(current&&!archive.trash.has(hash))return <Analysis key={current.id} data={parse(current.raw)}/>
 return <Index trash={archive.trash} entries={archive.entries} unavailable={archive.error} onSave={()=>refresh(load())}/>
}

function Index({entries,unavailable,onSave,trash}:{trash:Set<string>;entries:Entry[];unavailable:boolean;onSave:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 const [pdfMode,setMode]=useState(false)
 const [extracted,setExtracted]=useState('')
 const [pasted,setPasted]=useState('')
 const raw=pdfMode?extracted:pasted
 const setRaw=pdfMode?setExtracted:setPasted
 const [reading,setReading]=useState(false)
 const [attempt,restart]=useState(0)

 const [error,setError]=useState('')
 const rows=[
  ...entries.map(e=>({title:e.title,meta:'분석일 '+new Date(e.date).toLocaleDateString('ko-KR'),href:'#/analysis/'+e.id})),
  ...notices.map(n=>({title:n.title,meta:n.ministry+' · '+n.announcedAt,href:'#/notice/'+n.id})),
  {title:'2025년도 중소기업기술혁신개발사업 시행계획 공고',meta:'중소벤처기업부 · 2025-01-17',href:'#/analysis'}
 ]
 const [editing,edit]=useState(false)
 const [bin,openBin]=useState(false)
 const [warning,warn]=useState('')
 const active=rows.filter(r=>!trash.has(r.href))
 const removed=rows.filter(r=>trash.has(r.href))
 const visible=bin?removed:active
 function change(row:typeof rows[number],action:'delete'|'restore'|'erase'){
  const key=trashKey(row.href)
  const entry=entries.find(e=>row.href==='#/analysis/'+e.id)
  if(action==='delete'&&!window.confirm('「'+row.title+'」을(를) 휴지통으로 옮길까요? 나중에 복원할 수 있습니다.'))return
  if(action==='erase'&&(!entry||!window.confirm('「'+row.title+'」 원문과 분석을 영구 삭제할까요? 복구할 수 없습니다.')))return
  try{
   if(action==='delete')localStorage.setItem(key,'1')
   else{
    if(action==='erase'&&entry){
     if(!localStorage.getItem(key))throw new Error()
     localStorage.removeItem(prefix+entry.id)
    }
    localStorage.removeItem(key)
   }
   warn('')
  }catch{warn('변경을 저장하지 못했습니다. 브라우저 저장 공간과 목록을 확인하세요.')}
  onSave()
 }
 function save(){
  const text=raw.trim()
  if(!text||reading)return
  const existing=entries.find(e=>e.raw===text)
  const id=existing?.id??crypto.randomUUID()
  try{
   if(existing)localStorage.removeItem(trashKey('#/analysis/'+id))
   if(!existing)localStorage.setItem(prefix+id,JSON.stringify({id,title:parse(text).title.slice(0,140),raw:text,date:new Date().toISOString()}))
  }catch{setError('저장 공간이 부족하거나 브라우저 저장이 차단되어 있습니다. 브라우저 설정을 확인하세요.');return}
  onSave()
  location.hash='/analysis/'+id
 }
 return <div className="gov"><main className="archive">
 <div className="top"><h1>{bin?'휴지통':'공고 분석 목록'} <span>{visible.length}</span></h1>
 <div className="controls">
 {bin?<button onClick={()=>openBin(false)}>← 목록</button>:<>
 {editing&&<button className="more" onClick={()=>openBin(true)}>휴지통 ({removed.length})</button>}
 <button className="more" onClick={()=>edit(!editing)}>{editing?'완료':'편집'}</button>
 {!editing&&<button onClick={()=>dialog.current?.showModal()}>＋ 새 공고 분석</button>}
 </>}
 </div></div>
 {bin&&<p>이 브라우저에서 삭제한 공고입니다. 기본 제공 공고는 복원만 가능합니다.</p>}
 {unavailable&&<p role="alert">이 브라우저에서 저장한 목록을 불러올 수 없습니다.</p>}
 {warning&&<p role="alert">{warning}</p>}
 {visible.length===0?<section>{bin?'휴지통이 비었습니다.':'목록이 비었습니다. 편집에서 휴지통을 확인할 수 있습니다.'}</section>:
 <ul>{visible.map(row=>{
  const info=<div><small>{row.meta}</small><strong>{row.title}</strong></div>
  return <li key={row.href}>
   {editing?<>{info}<div className="controls">{bin?<>
    <button className="more" onClick={()=>change(row,'restore')}>복원</button>
    {row.href.startsWith('#/analysis/')&&<button className="remove" onClick={()=>change(row,'erase')}>영구 삭제</button>}
    </>:<button className="remove" onClick={()=>change(row,'delete')}>삭제</button>}</div></>:
    <a href={row.href}>{info}<span aria-hidden="true">→</span></a>}
  </li>
 })}</ul>}
 </main>
 <dialog ref={dialog} onClose={()=>restart(n=>n+1)}><form onSubmit={e=>{e.preventDefault();save()}}>
 <h3>새 공고 분석</h3>
 <nav style={{display:'flex',gap:6,marginBottom:12}}>
 <button type="button" className={pdfMode?'more':''} aria-pressed={!pdfMode} onClick={()=>{setMode(false);setError('')}}>본문 붙여넣기</button>
 <button type="button" className={pdfMode?'':'more'} aria-pressed={pdfMode} onClick={()=>{setMode(true);setError('')}}>PDF 업로드</button></nav>
 {pdfMode?<PdfInput key={attempt} onText={setExtracted} onBusy={setReading}/>:<p>제목과 본문을 줄바꿈을 유지해 붙여넣으세요.</p>}
 <textarea disabled={reading} aria-label="공고문 본문" placeholder={pdfMode?"추출한 본문을 확인하고 수정할 수 있습니다.":"공고문을 여기에 붙여넣으세요"} value={raw} onChange={e=>setRaw(e.target.value)}/>
 <small>PDF는 서버에 전송하지 않습니다. 분석한 본문만 이 브라우저에 저장됩니다. 사이트 데이터를 삭제하면 저장한 공고도 사라집니다.</small>
 {error&&<p role="alert">{error}</p>}
 <div><button type="button" className="more" onClick={()=>{restart(n=>n+1);setRaw('');setError('')}}>내용 지우기</button><button type="button" className="more" onClick={()=>dialog.current?.close()}>취소</button><button disabled={reading||!raw.trim()}>분석하기</button></div>
 </form></dialog></div>
}
