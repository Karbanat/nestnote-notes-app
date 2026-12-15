import { Button, TagChip } from '@nestnote/ui-library'
import { useState } from 'react'

import { NoteEditor } from '../components/NoteEditor'
import type { Note, Notebook } from '../types'

interface NotePageProps {
  note?: Note
  initialNotebookId?: string
  notebooks: Notebook[]
  isNew: boolean
  onSave: (note: Note) => void
  onNavigate: (path: string) => void
}

export function NotePage({ note, initialNotebookId, notebooks, isNew, onSave, onNavigate }: NotePageProps) {
  const [isEditing, setIsEditing] = useState(isNew)

  if (!note && !isNew) {
    return <section className="empty-state"><h1>Заметка не найдена</h1><a href="/">Вернуться к заметкам</a></section>
  }

  if (isEditing) {
    return (
      <>
        <header className="page-header compact-header">
          <div>
            <div className="eyebrow">{isNew ? 'НОВАЯ ЗАМЕТКА' : 'РЕДАКТИРОВАНИЕ'}</div>
            <h1>{isNew ? 'Запишите свою мысль' : 'Изменить заметку'}</h1>
            <p>Коротко или подробно — как вам удобно.</p>
          </div>
        </header>
        <NoteEditor
          initialNotebookId={initialNotebookId}
          note={note}
          notebooks={notebooks}
          onCancel={() => (isNew ? onNavigate('/') : setIsEditing(false))}
          onSave={onSave}
        />
      </>
    )
  }

  if (!note) {
    return null
  }

  const notebook = notebooks.find((item) => item.id === note.notebookId)

  return (
    <article className="note-detail">
      <div className="detail-topline">
        <a className="back-link" href={notebook ? `/notebooks/${notebook.id}` : '/'}>← Все заметки</a>
        <Button onClick={() => setIsEditing(true)} variant="secondary">Изменить</Button>
      </div>
      <div className="eyebrow">{notebook?.title ?? 'ЗАМЕТКА'}</div>
      <h1>{note.title}</h1>
      <time dateTime={note.updatedAt}>
        Изменено {new Intl.DateTimeFormat('ru-RU', { dateStyle: 'long' }).format(new Date(note.updatedAt))}
      </time>
      <div className="detail-tags">
        {note.tags.map((tag) => (
          <a href={`/tags/${encodeURIComponent(tag)}`} key={tag}><TagChip label={tag} /></a>
        ))}
      </div>
      <p className="detail-body">{note.body || 'В этой заметке пока нет текста.'}</p>
    </article>
  )
}
