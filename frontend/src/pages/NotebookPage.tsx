import { Button } from '@nestnote/ui-library'

import { NoteList } from '../components/NoteList'
import type { Note, Notebook } from '../types'

interface NotebookPageProps {
  notebook?: Notebook
  notes: Note[]
}

export function NotebookPage({ notebook, notes }: NotebookPageProps) {
  if (!notebook) {
    return <section className="empty-state"><h1>Блокнот не найден</h1><a href="/">Вернуться к заметкам</a></section>
  }

  return (
    <>
      <header className="page-header">
        <div>
          <div className="eyebrow">БЛОКНОТ</div>
          <h1><span className="heading-icon">{notebook.icon}</span>{notebook.title}</h1>
          <p>Ваши заметки и вложенные разделы в одном месте.</p>
        </div>
        <Button onClick={() => { window.location.href = '/notes/new' }}>
          <span aria-hidden="true">＋</span> Новая заметка
        </Button>
      </header>
      <div className="content-toolbar">
        <div className="toolbar-title">Заметки <span>{notes.length.toString().padStart(2, '0')}</span></div>
      </div>
      <NoteList notes={notes} emptyTitle="В этом блокноте пока пусто" emptyDescription="Создайте заметку и сохраните её в этот блокнот." />
    </>
  )
}
