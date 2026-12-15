import { Button } from '@nestnote/ui-library'
import { useState, type FormEvent } from 'react'

import type { Note, Notebook } from '../types'

interface NoteEditorProps {
  note?: Note
  initialNotebookId?: string
  notebooks: Notebook[]
  onSave: (note: Note) => void
  onCancel: () => void
}

export function NoteEditor({ note, initialNotebookId, notebooks, onSave, onCancel }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title ?? '')
  const [body, setBody] = useState(note?.body ?? '')
  const [notebookId, setNotebookId] = useState(note?.notebookId ?? initialNotebookId ?? notebooks[0]?.id ?? '')
  const [tagsText, setTagsText] = useState(note?.tags.join(', ') ?? '')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const tags = tagsText
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    onSave({
      id: note?.id ?? `note-${Date.now()}`,
      title: title.trim(),
      body: body.trim(),
      notebookId,
      tags: [...new Set(tags)],
      updatedAt: new Date().toISOString(),
    })
  }

  return (
    <form className="note-editor" onSubmit={handleSubmit}>
      <label className="editor-label" htmlFor="note-title">Заголовок</label>
      <input
        autoFocus
        className="editor-title"
        id="note-title"
        onChange={(event) => setTitle(event.target.value)}
        placeholder="Без названия"
        required
        value={title}
      />
      <label className="editor-label" htmlFor="note-body">Текст заметки</label>
      <textarea
        className="editor-body"
        id="note-body"
        onChange={(event) => setBody(event.target.value)}
        placeholder="Запишите мысль, пока она не потерялась..."
        rows={9}
        value={body}
      />
      <div className="editor-fields">
        <label className="editor-field" htmlFor="note-notebook">
          <span>Блокнот</span>
          <select id="note-notebook" onChange={(event) => setNotebookId(event.target.value)} value={notebookId}>
            {notebooks.map((notebook) => (
              <option key={notebook.id} value={notebook.id}>
                {notebook.parentId ? '↳ ' : ''}{notebook.title}
              </option>
            ))}
          </select>
        </label>
        <label className="editor-field" htmlFor="note-tags">
          <span>Метки</span>
          <input
            id="note-tags"
            onChange={(event) => setTagsText(event.target.value)}
            placeholder="идеи, работа"
            value={tagsText}
          />
        </label>
      </div>
      <div className="editor-actions">
        <Button onClick={onCancel} variant="secondary">Отмена</Button>
        <Button type="submit">Сохранить заметку</Button>
      </div>
    </form>
  )
}
