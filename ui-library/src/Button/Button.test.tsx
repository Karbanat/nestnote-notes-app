import { fireEvent, render, screen } from '@testing-library/react'

import { Button } from './Button'

describe('Button', () => {
  test('renders its label and primary medium defaults', () => {
    render(<Button>Новая заметка</Button>)

    expect(screen.getByRole('button', { name: 'Новая заметка' })).toHaveClass(
      'button--primary',
      'button--medium',
    )
  })

  test('supports variants, sizes, native attributes and extra classes', () => {
    render(
      <Button
        aria-label="Сохранить"
        className="editor-action"
        disabled
        size="small"
        type="submit"
        variant="secondary"
      >
        Сохранить
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Сохранить' })

    expect(button).toHaveClass('button--secondary', 'button--small', 'editor-action')
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('type', 'submit')
  })

  test('forwards click events', () => {
    const onClick = jest.fn()

    render(<Button onClick={onClick}>Открыть</Button>)
    fireEvent.click(screen.getByRole('button', { name: 'Открыть' }))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
