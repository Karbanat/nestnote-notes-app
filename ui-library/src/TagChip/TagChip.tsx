import type { MouseEventHandler } from 'react'

import './TagChip.css'

export interface TagChipProps {
  label: string
  selected?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
}

export function TagChip({ label, selected = false, onClick }: TagChipProps) {
  if (!onClick) {
    return <span className={`tag-chip${selected ? ' tag-chip--selected' : ''}`}>{label}</span>
  }

  return (
    <button
      aria-pressed={selected}
      className={`tag-chip tag-chip--interactive${selected ? ' tag-chip--selected' : ''}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  )
}
