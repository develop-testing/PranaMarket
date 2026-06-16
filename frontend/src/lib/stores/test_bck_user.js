import { writable } from 'svelte/store'
import { goto } from '$app/navigation'
import { browser } from '$app/environment'

export const user_store = writable({email: false, is_auth: false})

export const login_guest = async (email, password) => {
  const res = await fetch('http://localhost:2222/auth/login', {
    method: "POST",
    headers: {"Content-Type": "application/json",},
    body: JSON.stringify({email: email, password: password}),
    credentials: "include",
  })

  const text = await res.text()

  if (res.ok) {
    localStorage.setItem('user_session', JSON.stringify({
      email: email,
      is_auth: true
    }))
    return {ok: true, message: text}
  }

  if (!res.ok)
    return {ok: false, message: text}
}


export const register_guest = async (email, password) => {
  const res = await fetch('http://localhost:2222/auth/registration', {
    method: "POST",
    headers: {"Content-Type": "application/json",},
    body: JSON.stringify({email: email, password: password}),
    credentials: "include",
  })

  const text = await res.text()

  if (res.ok) {
    localStorage.setItem('user_session', JSON.stringify({
      email: email,
      is_auth: true
    }))
    return {ok: true, message: text}
  }

  if (!res.ok)
    return {ok: false, message: text}
}


export const logout = async () => {
  await fetch('http://localhost:2222/auth/logout', {
    credentials: "include",
  })

  localStorage.removeItem('user_session')
}

export const is_auth = () => {
  if (browser) {
    const session = localStorage.getItem('user_session')

    if (session) {
      return true
    }
  }

  return false
}

export const redirect_if_not_auth = () => {
  if (!is_auth()) goto('/auth/login')
}

export const fetch_profile = () => {
  const session = localStorage.getItem('user_session') ?? "{}"
  const data = JSON.parse(session)

  return data.email ?? false
}