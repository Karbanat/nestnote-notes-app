import { fireEvent, render, screen } from '@testing-library/react'

import { App } from './App'

describe('NestNote MVP', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.pushState({}, '', '/')
  })

  test('shows starter notes and filters by title and body text', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: 'План на эту неделю' })).toBeTruthy()
    fireEvent.change(screen.getByRole('searchbox', { name: 'Поиск по заметкам' }), {
      target: { value: 'выходной' },
    })

    expect(screen.getByRole('heading', { name: 'Книги на потом' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'План на эту неделю' })).toBeNull()
  })

  test('shows notes from nested notebooks when a parent notebook is selected', () => {
    window.history.pushState({}, '', '/notebooks/projects')
    render(<App />)

    expect(screen.getByRole('heading', { name: /Проекты/ })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Идеи для исследования' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'План на эту неделю' })).toBeNull()
  })

  test('creates a note with a notebook and tags and displays it', () => {
    window.history.pushState({}, '', '/notes/new')
    render(<App />)

    fireEvent.change(screen.getByLabelText('Заголовок'), { target: { value: 'Черновик идеи' } })
    fireEvent.change(screen.getByLabelText('Текст заметки'), { target: { value: 'Проверить MVP сценарий.' } })
    fireEvent.change(screen.getByLabelText('Метки'), { target: { value: 'учёба, идея' } })
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить заметку' }))

    expect(screen.getByRole('heading', { name: 'Черновик идеи' })).toBeTruthy()
    expect(screen.getByText('Проверить MVP сценарий.')).toBeTruthy()
    expect(window.localStorage.getItem('nestnote.notes.v1')).toContain('Черновик идеи')
  })

  test('completes the create, open and tag-filter flow from a nested notebook', () => {
    window.history.pushState({}, '', '/notebooks/projects')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Новая заметка' }))

    expect(window.location.pathname).toBe('/notes/new')
    expect(window.location.search).toBe('?notebook=projects')
    expect((screen.getByLabelText('Блокнот') as HTMLSelectElement).value).toBe('projects')

    fireEvent.change(screen.getByLabelText('Заголовок'), { target: { value: 'План прототипа' } })
    fireEvent.change(screen.getByLabelText('Текст заметки'), { target: { value: 'Собрать первый сценарий.' } })
    fireEvent.change(screen.getByLabelText('Метки'), { target: { value: 'учёба, продукт' } })
    fireEvent.click(screen.getByRole('button', { name: 'Сохранить заметку' }))

    expect(window.location.pathname).toBe('/notebooks/projects')
    expect(screen.getByRole('heading', { name: 'План прототипа' })).toBeTruthy()

    fireEvent.click(screen.getByRole('link', { name: /План прототипа/ }))
    expect(window.location.pathname).toMatch(/^\/notes\/note-/)
    expect(screen.getByRole('heading', { name: 'План прототипа' })).toBeTruthy()

    fireEvent.click(screen.getByRole('link', { name: 'учёба' }))
    expect(window.location.pathname).toBe('/tags/%D1%83%D1%87%D1%91%D0%B1%D0%B0')
    expect(screen.getByRole('heading', { name: /учёба/ })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'План прототипа' })).toBeTruthy()
  })
})
