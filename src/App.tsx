import Analysis from "./Analysis"
import { useEffect, useMemo, useState } from 'react'
import { CATEGORIES, REGIONS, programs, type Category, type Program } from './data/programs'
import { notices } from './data/notices'
import { formatDate, parseDate, startOfToday, statusLabel, getStatus as getStatusRaw, type Status } from './lib/dates'
import NoticePage from './pages/NoticePage'
import SiteHeader from './components/SiteHeader'
import { isFocusNotice, isFocusText } from './lib/focus'

function isFocusProgram(p: Program) {
  if (isFocusText([p.title, p.summary, ...p.tags].join(' '))) return true
  const n = p.noticeId ? notices.find((x) => x.id === p.noticeId) : undefined
  return n ? isFocusNotice(n) : false
}

type SortKey = 'deadline' | 'latest'

const getStatus = (p: Program, today: Date) => getStatusRaw(p.startDate, p.endDate, today)

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

export default function App() {
  const hash = useHashRoute()
  if (!hash || hash === "#/analysis") return <Analysis />
  const noticeId = hash.match(/^#\/notice\/([\w-]+)/)?.[1]
  const notice = noticeId ? notices.find((n) => n.id === noticeId) : undefined
  return (
    <>
      <SiteHeader currentNoticeId={notice?.id} />
      <a className="analysis-back" href="#/analysis">← 공고 분석으로 돌아가기</a>
      {notice ? <NoticePage notice={notice} /> : <ListPage />}
    </>
  )
}

function ListPage() {
  const today = useMemo(startOfToday, [])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<Category | '전체'>('전체')
  const [region, setRegion] = useState('전체')
  const [openOnly, setOpenOnly] = useState(false)
  const [sort, setSort] = useState<SortKey>('deadline')
  const [selected, setSelected] = useState<Program | null>(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = programs.filter((p) => {
      if (category !== '전체' && p.category !== category) return false
      if (region !== '전체' && p.region !== region && p.region !== '전국') return false
      if (openOnly && getStatus(p, today) !== '접수중') return false
      if (!q) return true
      return [p.title, p.agency, p.summary, p.target, ...p.tags].some((t) => t.toLowerCase().includes(q))
    })
    const rank: Record<Status, number> = { 접수중: 0, 접수예정: 1, 마감: 2 }
    return list.sort((a, b) => {
      if (sort === 'latest') return parseDate(b.startDate).getTime() - parseDate(a.startDate).getTime()
      const ra = rank[getStatus(a, today)]
      const rb = rank[getStatus(b, today)]
      if (ra !== rb) return ra - rb
      return parseDate(a.endDate).getTime() - parseDate(b.endDate).getTime()
    })
  }, [query, category, region, openOnly, sort, today])

  const openCount = programs.filter((p) => getStatus(p, today) === '접수중').length

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-inner">
          <p className="eyebrow">정부·공공 지원사업 모아보기</p>
          <h1>
            우리에게 맞는 <span className="accent">지원사업</span>을 찾아보세요
          </h1>
          <p className="hero-sub">
            지금 접수 중인 사업 <strong>{openCount}건</strong> · 전체 {programs.length}건
          </p>
          <div className="search">
            <span className="search-icon" aria-hidden>
              ⌕
            </span>
            <input
              type="search"
              placeholder="사업명, 기관, 키워드로 검색 (예: 청년, 수출, 시제품)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="지원사업 검색"
            />
          </div>
        </div>
      </header>

      <main className="content">
        <section className="filters" aria-label="필터">
          <div className="chips" role="group" aria-label="분야">
            {(['전체', ...CATEGORIES] as const).map((c) => (
              <button
                key={c}
                className={`chip ${category === c ? 'chip-on' : ''}`}
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="filter-row">
            <label className="select">
              지역
              <select value={region} onChange={(e) => setRegion(e.target.value)}>
                <option value="전체">전체</option>
                {REGIONS.filter((r) => r !== '전국').map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <label className="select">
              정렬
              <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
                <option value="deadline">마감 임박순</option>
                <option value="latest">최신 공고순</option>
              </select>
            </label>
            <label className="toggle">
              <input type="checkbox" checked={openOnly} onChange={(e) => setOpenOnly(e.target.checked)} />
              접수중만 보기
            </label>
          </div>
        </section>

        <p className="count">
          검색 결과 <strong>{results.length}</strong>건
        </p>

        {results.length === 0 ? (
          <div className="empty">
            <p>조건에 맞는 지원사업이 없어요.</p>
            <button
              className="link"
              onClick={() => {
                setQuery('')
                setCategory('전체')
                setRegion('전체')
                setOpenOnly(false)
              }}
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <ul className="grid">
            {results.map((p) => (
              <li key={p.id}>
                <ProgramCard program={p} today={today} onOpen={() => setSelected(p)} />
              </li>
            ))}
          </ul>
        )}
      </main>

      <footer className="footer">
        제목에 "(예시)"가 붙은 공고는 화면 확인용 <strong>예시 데이터</strong>예요. 실제 신청은 각 기관의 공식 공고를 확인하세요.
      </footer>

      {selected && <DetailModal program={selected} today={today} onClose={() => setSelected(null)} />}
    </div>
  )
}

function StatusBadge({ program, today }: { program: Program; today: Date }) {
  const { label, cls } = statusLabel(program.startDate, program.endDate, today)
  return <span className={`badge ${cls}`}>{label}</span>
}

function ProgramCard({ program: p, today, onOpen }: { program: Program; today: Date; onOpen: () => void }) {
  const closed = getStatus(p, today) === '마감'
  return (
    <button className={`card ${closed ? 'card-closed' : ''}`} onClick={onOpen}>
      <div className="card-top">
        <span className="card-tags">
          <span className="cat">{p.category}</span>
          {p.noticeId && <span className="cat cat-notice">공고 요약</span>}
        </span>
        <StatusBadge program={p} today={today} />
      </div>
      <h3 className={isFocusProgram(p) ? 'focus-title' : ''}>{p.title}</h3>
      <p className="agency">{p.agency}</p>
      <p className="summary">{p.summary}</p>
      <dl className="meta">
        <div>
          <dt>지원</dt>
          <dd>{p.amount}</dd>
        </div>
        <div>
          <dt>지역</dt>
          <dd>{p.region}</dd>
        </div>
        <div>
          <dt>기간</dt>
          <dd>
            {formatDate(p.startDate)} ~ {formatDate(p.endDate)}
          </dd>
        </div>
      </dl>
    </button>
  )
}

function DetailModal({ program: p, today, onClose }: { program: Program; today: Date; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="overlay" onClick={onClose}>
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close" onClick={onClose} aria-label="닫기">
          ×
        </button>
        <div className="card-top">
          <span className="cat">{p.category}</span>
          <StatusBadge program={p} today={today} />
        </div>
        <h2 id="modal-title" className={isFocusProgram(p) ? 'focus-title' : ''}>
          {p.title}
        </h2>
        <p className="agency">{p.agency}</p>
        <p className="modal-summary">{p.summary}</p>
        <dl className="detail">
          <dt>지원 대상</dt>
          <dd>{p.target}</dd>
          <dt>지원 규모</dt>
          <dd>{p.amount}</dd>
          <dt>지역</dt>
          <dd>{p.region}</dd>
          <dt>접수 기간</dt>
          <dd>
            {formatDate(p.startDate)} ~ {formatDate(p.endDate)}
          </dd>
        </dl>
        <div className="tags">
          {p.tags.map((t) => (
            <span key={t} className="tag">
              #{t}
            </span>
          ))}
        </div>
        {p.noticeId ? (
          <a className="cta cta-block" href={`#/notice/${p.noticeId}`} onClick={onClose}>
            공고문 요약 보기 →
          </a>
        ) : (
          <p className="notice">예시 데이터라 신청 링크는 아직 없어요.</p>
        )}
      </div>
    </div>
  )
}
