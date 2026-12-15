import { NoteList } from '../components/NoteList'
import type { Note } from '../types'

interface TagPageProps {
  tag: string
  notes: Note[]
}

export function TagPage({ tag, notes }: TagPageProps) {
  return (
    <>
      <header className="page-header">
        <div>
          <div className="eyebrow">ФИЛЬТР ПО МЕТКЕ</div>
          <h1><span className="tag-heading">#</span>{tag}</h1>
          <p>Все заметки с этой меткой.</p>
        </div>
        <a className="text-link" href="/">Сбросить фильтр <span aria-hidden="true">↗</span></a>
      </header>
      <div className="content-toolbar">
        <div className="toolbar-title">Заметки <span>{notes.length.toString().padStart(2, '0')}</span></div>
      </div>
      <NoteList notes={notes} emptyTitle="Метка пока не используется" emptyDescription="Эта метка появится здесь после добавления к заметке." />
    </>
  )
}
