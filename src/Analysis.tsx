import {useState, useRef} from 'react'
import './analysis.css'

const tracks = [
 ['수출지향형','4년','20억','5억',65,'50억 이상 · 수출 100만 달러 이상'],
 ['시장확대형','3년','6억','3억',75,'20억 이상'],
 ['시장대응형','2년','5억','2.5억',75,'20억 이상']
] as const
const sample = [
 ['1차 · 마감','2025.02.03 – 02.17  18:00','수출 전략형·해외진출 R&D / 확대 전략기술·인증실증 / 대응 일반·K-뷰티·소부장'],
 ['2차 · 마감','2025.05.08 – 05.21  18:00','수출 전략형 / 확대 인증실증·후불형 / 대응 일반·소부장']
]
const checks = [
 '중소기업기본법 제2조의 중소기업인지 확인하고 최근년도 매출 및 수출 실적을 위 표와 대조하세요.',
 '강소기업100+·아기유니콘200 선정기업은 매출 기준 예외가 있습니다. 수출지향형은 글로벌 경쟁력·도약 프로그램·혁신제품 등 별도 예외와 해외진출 계획서 요건을 4절에서 확인하세요.',
 '붙임2에서 전략품목 일치 여부를 확인하세요. 해외진출 R&D는 해외 전략 수립과 현지 실증이 필수입니다.',
 '주관·공동기관은 중소기업이며 대학 등 비영리기관은 위탁으로만 참여할 수 있습니다.',
 '기업 동시수행은 원칙상 1개, 졸업제 예외 포함 최대 2개입니다. 2025년 협약분부터 적용하며 붙임1의 산정 기준과 연구자 3책5공 예외를 확인하세요.',
 '참여제한·의무 불이행·부채비율·중복성 및 보안등급을 점검하세요. 자격·가점 증빙은 추가·수정 제출이 불가합니다.'
]
const groups = ['OHT 사업 적합성','반도체 산업','첨단제조 분야']
const opinions = [
 ['조건부 검토','시장대응형 일반·소부장을 먼저 검토하세요. OHT 이송 장비·제어 기술이 해당 로드맵 전략품목과 일치해야 합니다.'],
 ['직접 명시 없음','반도체 공장 내 웨이퍼 이송은 관련 응용 분야입니다. 국가전략기술이라는 표현만으로 반도체 지정 여부를 확정할 수 없습니다.'],
 ['연관 가능','자동 이송·공정 물류는 제조 자동화와 연결됩니다. 공고에 첨단제조 전용 분야가 명시되지는 않았습니다.']
]
const filters = [
 /\bOHT\b|천장\s*이송|천정\s*이송|오버헤드|자동\s*반송/i,
 /반도체|웨이퍼|웨이퍼팹|semiconductor|FOUP/i,
 /첨단\s*제조|스마트\s*(공장|제조|팩토리)|제조\s*(AI|자동화|혁신)|공정\s*자동화|지능형\s*제조/i
]
const indirect = [/물류|이송|반송|소부장|예지\s*보전|디지털\s*트윈/,/소부장|국가전략기술/,/자동화|로봇|물류|디지털\s*트윈|제조/]
function parse(raw:string){
 const lines=raw.normalize('NFKC').split(/\n|(?<=다\.)\s+/).map(s=>s.trim().replace(/\s+/g,' ')).filter(Boolean)
 const find=(re:RegExp)=>lines.find(s=>re.test(s))
 const collect=(re:RegExp)=>[...new Set(lines.flatMap((s,i)=>re.test(s)?[lines.slice(Math.max(0,i-1),i+2).join(' · ')]:[]))]
 return {
 title:find(/사업.*공고|년도.*사업|지원.*계획|모집.*공고/)||lines[0]||'제목 미확인',
 sectors:filters.map((re,i)=>{
 const direct=find(re), evidence=direct||find(indirect[i]!)
 return [direct?'관련 표현 발견':evidence?'간접 단서':'판단 보류',evidence||'관련 표현을 찾지 못했습니다. 세부 품목표를 확인하세요.']
 }),
 dates:collect(/접수|마감|신청\s*(기간|일시|일정|기한)|\d{1,2}\s*월\s*\d{1,2}\s*일|\d{1,4}[./-]\s*\d{1,2}[./-]\s*\d{1,2}|\d{1,2}:\d{2}/),
 funds:collect(/정부\s*(지원|출연)|지원\s*(금|한도|규모|비율)|[\d.]\s*(억|천만|백만|만\s*원|%|원)|부담|현금|현물|자부담|민간매칭/),
 rules:collect(/자격|신청\s*(대상|요건|제한|조건)|지원\s*(대상|분야|제외|요건)|중소기업|매출|수출|업력|소재지|필수|제한|불가|제외|의무|증빙|제출|보안|중복|3책|주관|참여기관|공동연구|위탁/)
 }
}
function Evidence({items}:{items:string[]}){
 const [all,set]=useState(false)
 return <>{!items.length&&<p>확인 가능한 문구가 없습니다. 원문과 붙임을 확인하세요.</p>}
 {items.slice(0,all?undefined:4).map(s=><p className="ev" key={s}>{s}</p>)}
 {items.length>4&&<button className="more" onClick={()=>set(!all)}>{all?'접기':'근거 '+items.length+'건 모두 보기'}</button>}</>
}
function Funding(){
 const [idx,select]=useState(2)
 const t=tracks[idx]!
 const grant=parseFloat(t[2])
 const company=grant*(100-t[4])/t[4]
 const won=(n:number)=>Math.ceil(n*10000).toLocaleString('ko-KR')+'만 원'
 return <>
 <p>전체 421억 원 · 316개 과제 내외. 아래는 과제당 최대 지원 조건입니다.</p>
 <div className="tablewrap"><table><thead><tr>{['내역사업','기간','정부지원','연간 한도','정부 비중','기업 부담','최근 매출·수출'].map(x=><th key={x}>{x}</th>)}</tr></thead>
 <tbody>{tracks.map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td>{r[4]}% 이내</td><td>{100-r[4]}% 이상</td><td>{r[5]}</td></tr>)}</tbody></table></div>
 <div className="calc"><select aria-label="계산할 사업" value={idx} onChange={e=>select(+e.target.value)}>{tracks.map((r,i)=><option key={i} value={i}>{r[0]}</option>)}</select>
 <strong>정부 {t[2]} 원</strong><strong>기업 최소 약 {won(company)}</strong><strong>그중 현금 최소 약 {won(company/10)}</strong></div>
 <small>정부 한도와 최대 비율을 적용한 예시입니다. 기업 부담액 중 10% 이상은 현금이며, 금액은 각각 만 원 단위로 올림했습니다.</small></>
}
export default function Analysis(){
 const dialog=useRef<HTMLDialogElement>(null)
 const [raw,setRaw]=useState('')
 const [data,setData]=useState<ReturnType<typeof parse>|null>(null)
 const [version,bump]=useState(0)
 function show(next:typeof data){setData(next);bump(v=>v+1);dialog.current?.close();window.scrollTo(0,0)}
 return <div className="gov">
 <header><div><b><span>◆</span> 지원사업 찾기</b><a href="#/">전체 목록 ↗</a></div></header>
 <main key={version}>
 <div className="top"><div><small>디앤디  /  OHT 시스템</small><h1>정부지원사업 공고 분석</h1></div>
 <div>{data&&<button className="more" onClick={()=>{setRaw('');show(null)}}>예시 보기</button>}<button onClick={()=>dialog.current?.showModal()}>＋ 새 공고 분석</button></div></div>
 <article><small>{data?'붙여넣은 공고  /  키워드 분석':'분석 예시  /  중소벤처기업부 제2025-24호  ·  2025.01.17'}</small>
 <h2>{data?data.title:'2025년도 중소기업기술혁신개발사업 시행계획 공고'}</h2>
 <p>{data?'관련 문구를 원문에서 추렸습니다. 제외 조건과 지원 대상은 앞뒤 문맥을 대조하세요.':'두 차수 모두 접수 마감  ·  OHT 신청 가능 여부는 붙임2의 세부 전략품목 확인 필요'}</p></article>
 <div className="sectors">{(data?.sectors||opinions).map(([status,note],i)=><section key={i}><small>0{i+1}　{groups[i]}</small><h3>{status}</h3><p>{note}</p></section>)}</div>
 <section><h3><em>04</em> 신청 일정</h3>{data?<Evidence items={data.dates}/>:<>
 {sample.map(([a,b,c])=><div className="round" key={a}><b>{a}</b><strong>{b}</strong><span>{c}</span></div>)}
 <p>2차 전략기술은 5절에만 포함되고 일정표·예산표에는 없어 별도 확인이 필요합니다. DCP 등은 별도 공고 대상입니다.</p>
 <a href="https://www.iris.go.kr" target="_blank" rel="noreferrer">IRIS 온라인 접수 ↗</a>　1357 · 전산 문의 1877-2041</>}</section>
 <section><h3><em>05</em> 정부지원금 및 기업부담금</h3>{data?<Evidence items={data.funds}/>:<Funding/>}</section>
 <section><h3><em>06</em> 신청 조건 및 유의사항</h3>{data?<Evidence items={data.rules}/>:checks.map(s=><label key={s}><input type="checkbox"/>{s}</label>)}</section>
 <small>{data?'자동 추출 결과는 지원 자격 판정이 아닙니다. 표의 행과 열이 복사 과정에서 분리될 수 있습니다.':'제공된 공고 본문 3~5절 및 8절 기준 · 붙임 자료 미포함 · 분야 적합성은 검토 의견입니다.'}</small>
 </main>
 <dialog ref={dialog}><form onSubmit={e=>{e.preventDefault();if(raw.trim())show(parse(raw))}}>
 <h3>새 공고 분석</h3><p>제목부터 신청 조건까지 본문을 붙여넣으세요. 줄바꿈을 유지하면 원문 확인이 쉽습니다.</p>
 <textarea aria-label="공고문 본문" placeholder="공고문을 여기에 붙여넣으세요" value={raw} onChange={e=>setRaw(e.target.value)}/>
 <small>브라우저에서만 분석합니다. 새로고침하면 입력 내용이 사라집니다.</small>
 <div><button type="button" className="more" onClick={()=>setRaw('')}>내용 지우기</button><button type="button" className="more" onClick={()=>dialog.current?.close()}>취소</button><button disabled={!raw.trim()}>분석하기</button></div>
 </form></dialog></div>
}
