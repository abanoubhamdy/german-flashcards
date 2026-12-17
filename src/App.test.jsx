import { beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'

beforeEach(() => {
  window.localStorage.clear()
  window.location.hash = ''
})

describe('App', () => {
  it('lists the 17 lessons', () => {
    render(<App />)
    expect(screen.getAllByRole('listitem')).toHaveLength(17)
    expect(screen.getByText('Lektion 17')).toBeInTheDocument()
  })

  it('opens a lesson and remembers a known card after a reload', async () => {
    const { unmount } = render(<App />)

    await userEvent.click(screen.getByText('Lektion 1').closest('button'))
    expect(screen.getByText('Card 1 of 3')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /i know this card/i }))
    expect(screen.getByText('Card 2 of 3')).toBeInTheDocument()

    unmount()
    render(<App />)

    // The lesson is still open, because the hash is still #/lesson/1,
    // and the first card is already marked as known.
    expect(screen.getByRole('button', { name: /known, undo/i })).toBeInTheDocument()
  })
})
