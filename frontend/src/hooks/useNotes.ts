import { useEffect, useState } from 'react'

import { starterNotes } from '../data/seed'
import type { Note } from '../types'

const storageKey = 'nestnote.notes.v1'

function isNote(value: unknown): value is Note {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const candidate = value as Record<string, unknown>

  return (
    typeof candidate.id === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.body === 'string' &&
    typeof candidate.notebookId === 'string' &&
    Array.isArray(candidate.tags) &&
    candidate.tags.every((tag: unknown) => typeof tag === 'string') &&
    typeof candidate.updatedAt === 'string'
  )
}

function readNotes(): Note[] {
  const stored = window.localStorage.getItem(storageKey)

  if (!stored) {
    return starterNotes
  }

  try {
    const parsed: unknown = JSON.parse(stored)

    if (Array.isArray(parsed) && parsed.every(isNote)) {
      return parsed
    }
  } catch {
    return starterNotes
  }

  return starterNotes
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(readNotes)

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(notes))
  }, [notes])

  return { notes, setNotes }
}
