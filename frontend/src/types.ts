export interface Notebook {
  id: string
  title: string
  parentId: string | null
  icon: string
}

export interface Note {
  id: string
  title: string
  body: string
  notebookId: string
  tags: string[]
  updatedAt: string
}
