import { Button } from '@nestnote/ui-library'

import { NoteList } from '../components/NoteList'
import type { Note } from '../types'

interface DashboardPageProps {
  notes: Note[]
  search: string
  onNavigate: (path: string) => void
}

export function DashboardPage({ notes, onNavigate, search }: DashboardPageProps) {
  const isSearching = search.trim().length > 0
  const todayLabel = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  return (
    <>
      <header className="page-header dashboard-header">
        <div>
          <div className="eyebrow">СЕГОДНЯ, {todayLabel}</div>
          <h1>{isSearching ? 'Результаты поиска' : 'Хороший день для идей'}</h1>
          <p>{isSearching ? `По запросу «${search}»` : 'Мысли на своих местах. Можно начинать.'}</p>
        </div>
        <Button onClick={() => onNavigate('/notes/new')}>
          <span aria-hidden="true">＋</span> Новая заметка
        </Button>
      </header>
      <div className="content-toolbar">
        <div className="toolbar-title">{isSearching ? 'Найдено' : 'Недавно обновлённые'} <span>{notes.length.toString().padStart(2, '0')}</span></div>
        <div className="sort-label">Сначала новые <span aria-hidden="true">⌄</span></div>
      </div>
      <NoteList notes={notes} />
    </>
  )
}
