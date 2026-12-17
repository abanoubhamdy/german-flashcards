import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Flashcard from './Flashcard.jsx'

const card = {
  de: 'Guten Morgen!',
  ar: 'صباح الخير',
  tr: 'النطق: جوتن مورجن',
}

describe('Flashcard', () => {
  it('shows the German phrase and the Arabic meaning', () => {
    render(<Flashcard card={card} flipped={false} onFlip={() => {}} />)

    expect(screen.getByText('Guten Morgen!')).toBeInTheDocument()
    expect(screen.getByText('صباح الخير')).toBeInTheDocument()
    expect(screen.getByText('النطق: جوتن مورجن')).toBeInTheDocument()
  })

  it('asks the parent to flip when it is clicked', async () => {
    const onFlip = vi.fn()
    render(<Flashcard card={card} flipped={false} onFlip={onFlip} />)

    await userEvent.click(screen.getByRole('button', { name: /show the meaning/i }))

    expect(onFlip).toHaveBeenCalledTimes(1)
  })

  it('marks the Arabic side as right to left', () => {
    render(<Flashcard card={card} flipped={true} onFlip={() => {}} />)

    expect(screen.getByText('صباح الخير')).toHaveAttribute('dir', 'rtl')
  })
})
