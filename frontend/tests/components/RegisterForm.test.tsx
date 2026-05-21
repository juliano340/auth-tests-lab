import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { RegisterForm } from '../../src/components/RegisterForm'

const mockRegister = vi.fn()

vi.mock('../../src/hooks/useAuth', () => ({
  useAuth: () => ({ register: mockRegister }),
}))

describe('RegisterForm', () => {
  it('renders name, email and password inputs', () => {
    render(<RegisterForm />)

    expect(screen.getByLabelText('Name')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toBeInTheDocument()
    expect(screen.getByLabelText('Password')).toBeInTheDocument()
  })

  it('shows error when submitting empty fields', async () => {
    const user = userEvent.setup()
    render(<RegisterForm />)

    await user.click(screen.getByRole('button', { name: 'Register' }))

    expect(screen.getByText('All fields are required')).toBeInTheDocument()
  })

  it('shows error for short password', async () => {
    const user = userEvent.setup()
    render(<RegisterForm />)

    await user.type(screen.getByLabelText('Name'), 'Alice')
    await user.type(screen.getByLabelText('Email'), 'alice@email.com')
    await user.type(screen.getByLabelText('Password'), '123')
    await user.click(screen.getByRole('button', { name: 'Register' }))

    expect(screen.getByText('Password must have at least 6 characters')).toBeInTheDocument()
  })

  it('calls register with form data on submit', async () => {
    const user = userEvent.setup()
    render(<RegisterForm />)

    await user.type(screen.getByLabelText('Name'), 'Alice')
    await user.type(screen.getByLabelText('Email'), 'alice@email.com')
    await user.type(screen.getByLabelText('Password'), '123456')
    await user.click(screen.getByRole('button', { name: 'Register' }))

    expect(mockRegister).toHaveBeenCalledWith({
      name: 'Alice',
      email: 'alice@email.com',
      password: '123456',
    })
  })

  it('shows error message when register fails', async () => {
    mockRegister.mockRejectedValueOnce(new Error('Email already in use'))

    const user = userEvent.setup()
    render(<RegisterForm />)

    await user.type(screen.getByLabelText('Name'), 'Alice')
    await user.type(screen.getByLabelText('Email'), 'existing@email.com')
    await user.type(screen.getByLabelText('Password'), '123456')
    await user.click(screen.getByRole('button', { name: 'Register' }))

    expect(screen.getByText('Email already in use')).toBeInTheDocument()
  })
})
