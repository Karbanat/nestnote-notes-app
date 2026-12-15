import { TagChip } from '@nestnote/ui-library'

import type { Note } from '../types'

interface NoteListProps {
  notes: Note[]
  emptyTitle?: string
  emptyDescription?: string
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(new Date(value))
}

export function NoteList({
  notes,
  emptyTitle = 'Пока ничего не найдено',
  emptyDescription = 'Попробуйте изменить запрос или выберите другой блокнот.',
}: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon">⌕</span>
        <h2>{emptyTitle}</h2>
        <p>{emptyDescription}</p>
      </div>
    )
  }

  return (
    <div className="note-grid">
      {notes.map((note) => (
        <article className="note-card" key={note.id}>
          <a className="note-card-link" href={`/notes/${note.id}`}>
            <div className="note-card-topline">
              <span className="note-card-mark">✳</span>
              <time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
            </div>
            <h2>{note.title || 'Без названия'}</h2>
            <p>{note.body || 'В этой заметке пока нет текста.'}</p>
          </a>
          <div className="note-card-tags">
            {note.tags.map((tag) => (
              <a aria-label={`Метка ${tag}`} href={`/tags/${encodeURIComponent(tag)}`} key={tag}>
                <TagChip label={tag} />
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  )
}
