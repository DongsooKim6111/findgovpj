import { useEffect, useRef, useState } from 'react'
import { notices } from '../data/notices'
import { formatDate, startOfToday, statusLabel } from '../lib/dates'
import { isFocusNotice } from '../lib/focus'

export default function SiteHeader({ currentNoticeId }: { currentNoticeId?: string }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const today = startOfToday()

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // 페이지를 옮기면 메뉴를 닫아요.
  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('hashchange', close)
    return () => window.removeEventListener('hashchange', close)
  }, [])

  const sorted = [...notices].sort((a, b) => b.announcedAt.localeCompare(a.announcedAt))

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="logo" href="#/">
          <span className="logo-mark" aria-hidden>
            ◆
          </span>
          지원사업 찾기
        </a>
        <nav className="site-nav">
          <a className={`nav-link ${!currentNoticeId ? 'nav-on' : ''}`} href="#/">
            전체 목록
          </a>
          <div className="dropdown" ref={ref}>
            <button
              className={`nav-link dropdown-btn ${currentNoticeId ? 'nav-on' : ''}`}
              aria-haspopup="true"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              공고 요약 <span className="count-pill">{notices.length}</span>
              <span className={`caret ${open ? 'caret-up' : ''}`} aria-hidden>
                ▾
              </span>
            </button>
            {open && (
              <div className="dropdown-menu" role="menu">
                <p className="dropdown-title">올린 공고문 요약</p>
                {sorted.length === 0 ? (
                  <p className="dropdown-empty">아직 올린 공고문이 없어요.</p>
                ) : (
                  sorted.map((n) => {
                    const st = statusLabel(n.applyStart, n.applyEnd, today)
                    return (
                      <a
                        key={n.id}
                        role="menuitem"
                        href={`#/notice/${n.id}`}
                        className={`dropdown-item ${n.id === currentNoticeId ? 'dropdown-item-on' : ''}`}
                        onClick={() => setOpen(false)}
                      >
                        <span className={`dropdown-item-title ${isFocusNotice(n) ? 'focus-title' : ''}`}>{n.title}</span>
                        <span className="dropdown-item-meta">
                          <span className={`badge ${st.cls}`}>{st.status === '마감' ? '마감' : st.label}</span>
                          {n.ministry} · 마감 {formatDate(n.applyEnd)}
                        </span>
                      </a>
                    )
                  })
                )}
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}
