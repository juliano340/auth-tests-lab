import React from 'react'
import { renderHook, waitFor } from '@testing-library/react'
import { describe, it, expect, beforeEach } from 'vitest'
import { AuthProvider } from '../../src/context/AuthContext'
import { useAuth } from '../../src/hooks/useAuth'

function wrapper({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}

beforeEach(() => {
  localStorage.clear()
})

describe('useAuth', () => {
  it('starts unauthenticated with no saved token', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.user).toBeNull()
    expect(result.current.token).toBeNull()
  })

  it('login updates user and saves token', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.loading).toBe(false))

    await result.current.login({ email: 'alice@email.com', password: '123456' })

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true)
    })
    expect(result.current.user?.email).toBe('alice@email.com')
    expect(result.current.token).toBe('fake-token')
    expect(localStorage.getItem('token')).toBe('fake-token')
  })

  it('register updates user and saves token', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.loading).toBe(false))

    await result.current.register({ name: 'Bob', email: 'bob@email.com', password: '123456' })

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(true)
    })
    expect(result.current.user?.name).toBe('Alice')
    expect(localStorage.getItem('token')).toBe('fake-token')
  })

  it('logout clears user and token', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.loading).toBe(false))

    await result.current.login({ email: 'alice@email.com', password: '123456' })
    await waitFor(() => expect(result.current.isAuthenticated).toBe(true))

    result.current.logout()

    await waitFor(() => {
      expect(result.current.isAuthenticated).toBe(false)
    })
    expect(result.current.user).toBeNull()
    expect(result.current.token).toBeNull()
    expect(localStorage.getItem('token')).toBeNull()
  })

  it('restores session when token exists in localStorage', async () => {
    localStorage.setItem('token', 'fake-token')

    const { result } = renderHook(() => useAuth(), { wrapper })

    await waitFor(() => expect(result.current.loading).toBe(false))

    expect(result.current.isAuthenticated).toBe(true)
    expect(result.current.user?.email).toBe('alice@email.com')
  })
})
