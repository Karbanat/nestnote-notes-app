import type { Note, Notebook } from '../types'

export const notebooks: Notebook[] = [
  { id: 'personal', title: 'Личное', parentId: null, icon: '◌' },
  { id: 'work', title: 'Работа', parentId: null, icon: '▤' },
  { id: 'projects', title: 'Проекты', parentId: 'work', icon: '⌘' },
  { id: 'research', title: 'Исследования', parentId: 'projects', icon: '⌕' },
  { id: 'home', title: 'Дом и быт', parentId: 'personal', icon: '⌂' },
]

export const starterNotes: Note[] = [
  {
    id: 'note-weekly-plan',
    title: 'План на эту неделю',
    body: 'Собрать основные задачи, оставить свободное место для новых идей и не перегружать календарь.',
    notebookId: 'work',
    tags: ['планирование', 'важное'],
    updatedAt: '2026-12-14T10:30:00.000Z',
  },
  {
    id: 'note-research',
    title: 'Идеи для исследования',
    body: 'Посмотреть на заметки как на маленькие строительные блоки. Проверить, какие связи между темами будут полезны.',
    notebookId: 'research',
    tags: ['идеи', 'дизайн'],
    updatedAt: '2026-12-13T15:15:00.000Z',
  },
  {
    id: 'note-reading',
    title: 'Книги на потом',
    body: 'Сохранить список книг, к которым хочется вернуться в спокойный выходной.',
    notebookId: 'personal',
    tags: ['чтение', 'идеи'],
    updatedAt: '2026-12-12T08:45:00.000Z',
  },
  {
    id: 'note-home',
    title: 'Небольшие дела для дома',
    body: 'Заменить лампу в прихожей, полить растения и разобрать одну полку.',
    notebookId: 'home',
    tags: ['дом', 'список'],
    updatedAt: '2026-12-10T12:00:00.000Z',
  },
]
