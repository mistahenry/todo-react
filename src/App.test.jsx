import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

const mockTasks = [
  { id: "todo-0", name: "Test Task", completed: false }
]

describe('App component', () => {
  it('renders todo app', () => {
    render(<App tasks={mockTasks} />)
    expect(screen.getByText(/todo/i)).toBeInTheDocument()
  })
})
