import { Button } from '@nestnote/ui-library'
import { useState } from 'react'

import type { Notebook } from '../types'

interface SidebarProps {
  notebooks: Notebook[]
  noteCount: number
  search: string
  onSearch: (value: string) => void
}

interface NotebookBranchProps {
  notebook: Notebook
  allNotebooks: Notebook[]
  depth: number
}

function NotebookBranch({ notebook, allNotebooks, depth }: NotebookBranchProps) {
  const children = allNotebooks.filter((item) => item.parentId === notebook.id)
  const selected = window.location.pathname === `/notebooks/${notebook.id}`

  return (
    <>
      <a
        aria-current={selected ? 'page' : undefined}
        className={`notebook-link${selected ? ' notebook-link--selected' : ''}`}
        href={`/notebooks/${notebook.id}`}
        key={notebook.id}
        style={{ paddingLeft: `${12 + depth * 18}px` }}
      >
        <span className="notebook-icon">{notebook.icon}</span>
        <span>{notebook.title}</span>
        <span className="notebook-dot" />
      </a>
      {children.map((child) => (
        <NotebookBranch
          allNotebooks={allNotebooks}
          depth={depth + 1}
          key={child.id}
          notebook={child}
        />
      ))}
    </>
  )
}

export function Sidebar({ notebooks, noteCount, search, onSearch }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(true)
  const roots = notebooks.filter((notebook) => notebook.parentId === null)
  const isHome = window.location.pathname === '/'

  return (
    <aside className="sidebar">
      <a aria-label="NestNote — на главную" className="brand" href="/">
        <span className="brand-mark">n.</span>
        <span className="brand-name">nestnote</span>
      </a>
      <label className="search-box">
        <span aria-hidden="true" className="search-icon">⌕</span>
        <span className="visually-hidden">Поиск по заметкам</span>
        <input
          aria-label="Поиск по заметкам"
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Найти заметку..."
          type="search"
          value={search}
        />
        <kbd>⌘ K</kbd>
      </label>
      <nav aria-label="Основная навигация" className="side-nav">
        <a aria-current={isHome ? 'page' : undefined} className={`side-link${isHome ? ' side-link--active' : ''}`} href="/">
          <span className="nav-symbol">▦</span> Все заметки
          <span className="nav-count">{noteCount.toString().padStart(2, '0')}</span>
        </a>
      </nav>
      <div className="section-heading">
        <span>БЛОКНОТЫ</span>
        <Button
          aria-label={isOpen ? 'Свернуть блокноты' : 'Развернуть блокноты'}
          onClick={() => setIsOpen(!isOpen)}
          size="small"
          variant="quiet"
        >
          {isOpen ? '−' : '+'}
        </Button>
      </div>
      {isOpen && (
        <nav aria-label="Вложенные блокноты" className="notebook-tree">
          {roots.map((notebook) => (
            <NotebookBranch allNotebooks={notebooks} depth={0} key={notebook.id} notebook={notebook} />
          ))}
        </nav>
      )}
      <div className="sidebar-footer">
        <div className="avatar">V</div>
        <div className="user-copy">
          <strong>Мои заметки</strong>
          <span>Личное пространство</span>
        </div>
        <span aria-hidden="true" className="more-icon">···</span>
      </div>
    </aside>
  )
}
