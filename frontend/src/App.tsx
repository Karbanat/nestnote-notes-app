import { useEffect, useMemo, useState } from 'react'
import type { MouseEvent } from 'react'

import { Sidebar } from './components/Sidebar'
import { notebooks } from './data/seed'
import { useNotes } from './hooks/useNotes'
import { DashboardPage } from './pages/DashboardPage'
import { NotePage } from './pages/NotePage'
import { NotebookPage } from './pages/NotebookPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { TagPage } from './pages/TagPage'
import type { Note } from './types'

function collectNotebookIds(rootId: string) {
  const ids = new Set([rootId])
  let added = true

  while (added) {
    added = false

    notebooks.forEach((notebook) => {
      if (notebook.parentId && ids.has(notebook.parentId) && !ids.has(notebook.id)) {
        ids.add(notebook.id)
        added = true
      }
    })
  }

  return ids
}

export function App() {
  const { notes, setNotes } = useNotes()
  const [pathname, setPathname] = useState(window.location.pathname)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname)

    window.addEventListener('popstate', updatePath)

    return () => window.removeEventListener('popstate', updatePath)
  }, [])

  function navigate(path: string) {
    window.history.pushState({}, '', path)
    setPathname(window.location.pathname)
  }

  function handleInternalNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    const target = event.target

    if (!(target instanceof Element)) {
      return
    }

    const link = target.closest('a')

    if (!link || link.target || link.hasAttribute('download')) {
      return
    }

    const destination = new URL(link.href)

    if (destination.origin !== window.location.origin) {
      return
    }

    event.preventDefault()
    navigate(`${destination.pathname}${destination.search}${destination.hash}`)
  }

  const searchFilteredNotes = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('ru')

    if (!query) {
      return notes
    }

    return notes.filter((note) =>
      [note.title, note.body, ...note.tags].some((value) => value.toLocaleLowerCase('ru').includes(query)),
    )
  }, [notes, search])

  const newNote = pathname === '/notes/new'
  const noteMatch = pathname.match(/^\/notes\/([^/]+)$/)
  const notebookMatch = pathname.match(/^\/notebooks\/([^/]+)$/)
  const tagMatch = pathname.match(/^\/tags\/([^/]+)$/)
  const note = noteMatch ? notes.find((item) => item.id === decodeURIComponent(noteMatch[1])) : undefined
  const requestedNotebookId = new URLSearchParams(window.location.search).get('notebook')
  const initialNotebookId = notebooks.some((item) => item.id === requestedNotebookId)
    ? requestedNotebookId ?? undefined
    : undefined

  function saveNote(savedNote: Note) {
    setNotes((current) => {
      const exists = current.some((item) => item.id === savedNote.id)

      return exists
        ? current.map((item) => (item.id === savedNote.id ? savedNote : item))
        : [savedNote, ...current]
    })
    navigate(`/notebooks/${encodeURIComponent(savedNote.notebookId)}`)
  }

  let content

  if (newNote || noteMatch) {
    content = (
      <NotePage
        initialNotebookId={initialNotebookId}
        isNew={newNote}
        key={`${pathname}${window.location.search}`}
        note={note}
        notebooks={notebooks}
        onNavigate={navigate}
        onSave={saveNote}
      />
    )
  } else if (notebookMatch) {
    const notebook = notebooks.find((item) => item.id === decodeURIComponent(notebookMatch[1]))
    const notebookIds = notebook ? collectNotebookIds(notebook.id) : new Set<string>()

    const notebookNotes = searchFilteredNotes.filter((item) => notebookIds.has(item.notebookId))

    content = <NotebookPage notebook={notebook} notes={notebookNotes} onNavigate={navigate} />
  } else if (tagMatch) {
    const tag = decodeURIComponent(tagMatch[1])

    const tagNotes = searchFilteredNotes.filter((item) => item.tags.includes(tag))

    content = <TagPage notes={tagNotes} tag={tag} />
  } else if (pathname === '/') {
    content = <DashboardPage notes={searchFilteredNotes} onNavigate={navigate} search={search} />
  } else {
    content = <NotFoundPage />
  }

  return (
    <div className="app-shell" onClick={handleInternalNavigation}>
      <Sidebar noteCount={notes.length} notebooks={notebooks} onSearch={setSearch} search={search} />
      <main className="main-content">
        <div className="mobile-brand"><span className="brand-mark">n.</span> nestnote</div>
        {content}
        <footer className="page-footer"><span>Сохраняйте мысли. Остальное подождёт.</span><span>● Всё сохранено</span></footer>
      </main>
    </div>
  )
}
