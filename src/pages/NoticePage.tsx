import { useEffect, useMemo, useState } from 'react'
import type { Notice } from '../data/notices'
import { formatDate, startOfToday, statusLabel } from '../lib/dates'
import { FOCUS_NAME, focusTasks, isFocusNotice, isFocusTask } from '../lib/focus'

// 과제명에 'AI'가 들어간 과제는 지원 대상 과제 표에서 빨간색으로 표시해요.
const isAiTask = (title: string) => /AI/.test(title)

const SECTIONS = [
  { id: 'overview', label: '한눈에 보기' },
  { id: 'budget', label: '지원 규모' },
  { id: 'eligibility', label: '신청 자격' },
  { id: 'tasks', label: '지원 과제' },
  { id: 'evaluation', label: '평가 기준' },
  { id: 'schedule', label: '일정·서류' },
  { id: 'contact', label: '유의사항·문의' },
]

export default function NoticePage({ notice: n }: { notice: Notice }) {
  const today = useMemo(startOfToday, [])
  const st = statusLabel(n.applyStart, n.applyEnd, today)
  const [field, setField] = useState('전체')

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${n.title} 요약 | 지원사업 찾기`
    return () => {
      document.title = '지원사업 찾기'
    }
  }, [n])

  const focusList = focusTasks(n)
  const noticeIsFocus = isFocusNotice(n)
  const FOCUS_CHIP = `${FOCUS_NAME} 관련`
  const fields = [
    '전체',
    ...(focusList.length > 0 ? [FOCUS_CHIP] : []),
    ...Array.from(new Set(n.tasks.map((t) => t.field))),
  ]
  const tasks =
    field === '전체' ? n.tasks : field === FOCUS_CHIP ? focusList : n.tasks.filter((t) => t.field === field)
  const totalScore = n.evaluation.reduce((s, e) => s + e.score, 0)

  return (
    <div className="page notice-page">
      <header className="notice-hero">
        <div className="notice-hero-inner">
          <a className="back" href="#/">
            ← 목록으로
          </a>
          <div className="notice-badges">
            <span className="cat cat-light">공고 요약</span>
            <span className={`badge ${st.cls}`}>{st.status === '마감' ? '접수 마감' : st.label}</span>
          </div>
          <h1 className={noticeIsFocus ? 'focus-title-light' : ''}>{n.title}</h1>
          <p className="notice-meta">
            {n.noticeNo} · {n.ministry} · 전문기관 {n.agency} · 공고일 {formatDate(n.announcedAt)}
          </p>
          <p className="one-liner">{n.oneLiner}</p>
        </div>
      </header>

      <nav className="toc" aria-label="목차">
        <div className="toc-inner">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#/notice/${n.id}`} onClick={(e) => {
              e.preventDefault()
              document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}>
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <main className="notice-content">
        {st.status === '마감' && (
          <div className="alert">
            이 공고는 <strong>{formatDate(n.applyEnd)} {n.applyEndTime}</strong>에 접수가 끝났어요. 미응모 과제는 재공고될 수 있으니
            IRIS에서 확인해 보세요.
          </div>
        )}

        <section id="overview" className="section">
          <h2>한눈에 보기</h2>
          <div className="facts">
            {n.keyFacts.map((f) => (
              <div key={f.label} className="fact">
                <p className="fact-label">{f.label}</p>
                <p className="fact-value">{f.value}</p>
                {f.sub && <p className="fact-sub">{f.sub}</p>}
              </div>
            ))}
          </div>
          <div className="purpose">
            {n.purpose.map((p) => (
              <div key={p.name} className="purpose-item">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="budget" className="section">
          <h2>지원 규모와 기간</h2>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>내역사업</th>
                  <th>공고예산</th>
                  <th>신규 과제</th>
                </tr>
              </thead>
              <tbody>
                {n.budget.map((b) => (
                  <tr key={b.name}>
                    <td>{b.name}</td>
                    <td className="num">{b.amount}</td>
                    <td className="num">{b.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="bullets">
            {n.periodNotes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <h3 className="sub-title">정부지원 비율과 기관 현금부담</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>기관 유형</th>
                  <th>원천기술형</th>
                  <th>혁신제품형</th>
                  <th>기관부담 중 현금</th>
                </tr>
              </thead>
              <tbody>
                {n.fundingRates.map((r) => (
                  <tr key={r.org}>
                    <td>{r.org}</td>
                    <td className="num">{r.original}</td>
                    <td className="num">{r.innovative}</td>
                    <td className="num">{r.cash}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="caption">정부지원 비율은 해당 기관 연구개발비 대비, 현금부담 비율은 기관부담연구개발비 대비예요.</p>
          <ul className="bullets">
            {n.fundingNotes.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section id="eligibility" className="section">
          <h2>신청 자격</h2>
          <div className="two-col">
            <div className="box box-ok">
              <h3>신청할 수 있어요</h3>
              <ul className="bullets">
                {n.eligibility.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="box box-no">
              <h3>이런 경우 지원에서 빠져요</h3>
              <ul className="bullets">
                {n.exclusions.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="tasks" className="section">
          <h2>
            지원 대상 과제 <span className="muted">{n.tasks.length}개</span>
          </h2>
          <div className={`focus-box ${focusList.length > 0 ? 'focus-box-hit' : ''}`}>
            <p className="focus-box-title">{FOCUS_NAME} 관련 과제</p>
            {focusList.length > 0 ? (
              <p>
                <strong>{focusList.length}개</strong> 과제가 해당돼요. 아래 표에서 <span className="focus-title">빨간 제목</span>으로
                표시했어요.
              </p>
            ) : (
              <p>
                이 공고에는 해당하는 과제가 없어요. 공고문 전체에서 OHT, 호이스트, 반송, 물류, 이송, AGV·AMR 같은 표현을 찾지
                못했어요.
              </p>
            )}
          </div>
          <div className="chips">
            {fields.map((f) => (
              <button key={f} className={`chip ${field === f ? 'chip-on' : ''}`} onClick={() => setField(f)} aria-pressed={field === f}>
                {f}
              </button>
            ))}
          </div>
          <p className="legend">
            <span className="legend-dot" aria-hidden />
            <span className="focus-title">빨간색 과제명</span>은 과제명에 'AI'가 들어간 과제예요 (
            {n.tasks.filter((t) => isAiTask(t.title)).length}개).
          </p>
          <div className="table-wrap">
            <table className="task-table">
              <thead>
                <tr>
                  <th>번호</th>
                  <th>과제명</th>
                  <th>주관기관</th>
                  <th>지원규모</th>
                  <th>기간</th>
                  <th>유형</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((t) => (
                  <tr key={t.no}>
                    <td className="num">{t.no}</td>
                    <td className={`task-title ${isFocusTask(t) || isAiTask(t.title) ? 'focus-title' : ''}`}>
                      {t.title}
                      <span className="task-field">{t.field}</span>
                    </td>
                    <td>{t.lead}</td>
                    <td className="num">{(t.budget / 100).toFixed(1).replace(/\.0$/, '')}억 원</td>
                    <td className="num">{t.months}개월</td>
                    <td>
                      <span className={`type type-${t.type === '원천기술' ? 'origin' : 'product'}`}>{t.type}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="caption">
            모든 과제는 일반형·품목지정형이에요. 1~6번 과제는 협약 후 R&D 자율성트랙(일반)을 신청할 수 있어요. 세부 품목·RFP는 공고
            첨부파일을 확인하세요.
          </p>
        </section>

        <section id="evaluation" className="section">
          <h2>평가 기준</h2>
          <div className="score-bars">
            {n.evaluation.map((e) => (
              <div key={e.item} className="score-row">
                <div className="score-head">
                  <span className="score-name">{e.item}</span>
                  <span className="score-val">{e.score}점</span>
                </div>
                <div className="bar">
                  <div className="bar-fill" style={{ width: `${(e.score / totalScore) * 100}%` }} />
                </div>
                <p className="score-detail">{e.detail}</p>
              </div>
            ))}
          </div>
          <p className="pass-rule">{n.passRule}</p>
          <div className="two-col">
            <div className="box box-ok">
              <h3>가점</h3>
              <ul className="bullets">
                {n.bonuses.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="box box-no">
              <h3>감점</h3>
              <ul className="bullets">
                {n.penalties.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="schedule" className="section">
          <h2>추진 일정</h2>
          <ol className="timeline">
            {n.schedule.map((s) => (
              <li key={s.step}>
                <span className="tl-when">{s.when}</span>
                <span className="tl-step">{s.step}</span>
              </li>
            ))}
          </ol>
          <p className="caption">일정과 평가방식은 상황에 따라 바뀔 수 있어요.</p>

          <h3 className="sub-title">제출 서류</h3>
          <ul className="docs">
            {n.documents.map((d) => (
              <li key={d.name}>
                <span className={`req ${d.required ? 'req-on' : ''}`}>{d.required ? '필수' : '해당 시'}</span>
                <span className="doc-name">{d.name}</span>
                <span className="doc-who">{d.who}</span>
              </li>
            ))}
          </ul>
          <p className="caption">모든 서류는 IRIS에 온라인으로 제출해요. 오프라인 제출은 필요 없어요.</p>
        </section>

        <section id="contact" className="section">
          <h2>꼭 알아둘 점</h2>
          <ul className="bullets tips">
            {n.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>

          <h3 className="sub-title">문의처</h3>
          <ul className="contacts">
            {n.contacts.map((c) => (
              <li key={c.label}>
                <span>{c.label}</span>
                <a href={`tel:${c.value.replace(/-/g, '')}`}>{c.value}</a>
              </li>
            ))}
          </ul>

          <a className="cta" href={n.applyUrl} target="_blank" rel="noreferrer">
            범부처통합연구지원시스템(IRIS)에서 원문 보기 →
          </a>
        </section>

        <p className="source-note">
          이 페이지는 공고문 「{n.sourceFile}」을 읽고 정리한 요약이에요. 신청 전에는 반드시 원문과 첨부 RFP를 확인하세요.
        </p>
      </main>
    </div>
  )
}
