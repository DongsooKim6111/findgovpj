import {useEffect, useRef, useState} from 'react'
import Analysis, {parse} from './Analysis'
import {notices} from './data/notices'
import NoticePage from './pages/NoticePage'

const prefix='findgovpj:notice:'
type Entry={id:string; title:string; date:string; raw:string}

function load(){
 const entries:Entry[]=[]
 try{
  for(const key of Object.keys(localStorage)){
   if(!key.startsWith(prefix)) continue
   try{
    const item=JSON.parse(localStorage.getItem(key) || 'null')
    if(item && prefix+item.id===key && ['raw','title','date'].every(k=>typeof item[k]==='string')) entries.push(item)
   }catch{continue}
  }
 }catch{return {entries,error:true}}
 return {entries:entries.sort((a,b)=>b.date.localeCompare(a.date)),error:false}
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
 if(notice)return <NoticePage notice={notice}/>
 if(hash==='#/analysis')return <Analysis data={null}/>
 const current=archive.entries.find(e=>hash==='#/analysis/'+e.id)
 if(current)return <Analysis key={current.id} data={parse(current.raw)}/>
 return <Index entries={archive.entries} unavailable={archive.error} onSave={()=>refresh(load())}/>
}

function Index({entries,unavailable,onSave}:{entries:Entry[];unavailable:boolean;onSave:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null)
 const [raw,setRaw]=useState('')
 const [error,setError]=useState('')
 const rows=[
  ...entries.map(e=>({title:e.title,meta:'분석일 '+new Date(e.date).toLocaleDateString('ko-KR'),href:'#/analysis/'+e.id})),
  ...notices.map(n=>({title:n.title,meta:n.ministry+' · '+n.announcedAt,href:'#/notice/'+n.id})),
  {title:'2025년도 중소기업기술혁신개발사업 시행계획 공고',meta:'중소벤처기업부 · 2025-01-17',href:'#/analysis'}
 ]
 function save(){
  const text=raw.trim()
  if(!text)return
  const existing=entries.find(e=>e.raw===text)
  const id=existing?.id??crypto.randomUUID()
  try{
   if(!existing)localStorage.setItem(prefix+id,JSON.stringify({id,title:parse(text).title.slice(0,140),raw:text,date:new Date().toISOString()}))
  }catch{setError('저장 공간이 부족하거나 브라우저 저장이 차단되어 있습니다. 브라우저 설정을 확인하세요.');return}
  onSave()
  location.hash='/analysis/'+id
 }
 return <div className="gov"><main className="archive">
 <div className="top"><h1>공고 분석 목록 <span>{rows.length}</span></h1>
 <button onClick={()=>dialog.current?.showModal()}>＋ 새 공고 분석</button></div>
 {unavailable&&<p role="alert">이 브라우저에서 저장한 목록을 불러올 수 없습니다.</p>}
 <ul>{rows.map(row=><li key={row.href}><a href={row.href}>
 <div><small>{row.meta}</small><strong>{row.title}</strong></div><span aria-hidden="true">→</span>
 </a></li>)}</ul>
 </main>
 <dialog ref={dialog}><form onSubmit={e=>{e.preventDefault();save()}}>
 <h3>새 공고 분석</h3><p>제목과 본문을 줄바꿈을 유지해 붙여넣으세요.</p>
 <textarea aria-label="공고문 본문" placeholder="공고문을 여기에 붙여넣으세요" value={raw} onChange={e=>setRaw(e.target.value)}/>
 <small>입력한 공고는 이 기기의 현재 브라우저에만 저장됩니다. 사이트 데이터를 삭제하면 저장한 공고도 사라집니다.</small>
 {error&&<p role="alert">{error}</p>}
 <div><button type="button" className="more" onClick={()=>setRaw('')}>내용 지우기</button><button type="button" className="more" onClick={()=>dialog.current?.close()}>취소</button><button disabled={!raw.trim()}>분석하기</button></div>
 </form></dialog></div>
}
