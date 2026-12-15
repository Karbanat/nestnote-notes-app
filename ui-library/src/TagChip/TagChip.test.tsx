import { fireEvent, render, screen } from '@testing-library/react'

import { TagChip } from './TagChip'

describe('TagChip', () => {
  test('renders a static label', () => {
    render(<TagChip label="Работа" />)

    expect(screen.getByText('Работа').tagName).toBe('SPAN')
  })

  test('exposes selected state and calls its callback', () => {
    const onClick = jest.fn()

    render(<TagChip label="Идеи" onClick={onClick} selected />)
    const chip = screen.getByRole('button', { name: 'Идеи' })

    expect(chip).toHaveAttribute('aria-pressed', 'true')

    fireEvent.click(chip)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
