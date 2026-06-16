import { writable } from 'svelte/store'
import { goto } from '$app/navigation'
import { browser } from '$app/environment'

export const user_store = writable({email: false, is_auth: false})

export const login_guest = (email) => {
  user_store.email = email
  user_store.is_auth = true

  localStorage.setItem('user_session', JSON.stringify({
    email: email,
    is_auth: true
  }))
}

export const logout = () => {
  user_store.email = false
  user_store.is_auth = false
  localStorage.removeItem('user_session')
}

export const is_auth = () => {
  if (user_store.is_auth) return true

  if (browser) {
    const session = localStorage.getItem('user_session')

    if (session) {
      login_guest(JSON.parse(session).email)
      return true
    }
  }

  return false
}

export const redirect_if_not_auth = () => {
  if (!is_auth()) goto('/auth/login')
}

export const fetch_profile = () => {
  return user_store.email
}