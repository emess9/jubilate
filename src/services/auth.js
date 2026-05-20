import { supabase } from '../lib/supabaseClient'

let userData = {
  id: null,
  email: null,
  name: null,
}

let observers = []

// Leemos la sesión guardada en caché al iniciar
if (localStorage.getItem('user')) {
  userData = JSON.parse(localStorage.getItem('user'))
}

loadCurrentUser()

async function loadCurrentUser() {
  const { data } = await supabase.auth.getUser()

  if (data.user === null) {
    return
  }

  updateUserData({
    id: data.user.id,
    email: data.user.email,
    name: data.user.user_metadata?.display_name || data.user.email,
  })
}

/**
 * @param {{email: string, password: string, name: string}} credentials
 */
export async function register({ email, password, name }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        display_name: name,
      },
    },
  })

  if (error) {
    console.error('[auth.js register] Error al crear cuenta en Supabase: ', error)
    throw new Error(error.message)
  }

  updateUserData({
    id: data.user.id,
    email: data.user.email,
    name: data.user.user_metadata?.display_name || data.user.email,
  })

  return data.user
}

/**
 * @param {{email: string, password: string}} credentials
 */
export async function login({ email, password }) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    console.error('[auth.js login] Error al iniciar sesión en Supabase: ', error)
    throw new Error(error.message)
  }

  updateUserData({
    id: data.user.id,
    email: data.user.email,
    name: data.user.user_metadata?.display_name || data.user.email,
  })

  return data.user
}

export async function logout() {
  const { error } = await supabase.auth.signOut()

  if (error) {
    console.error('[auth.js logout] Error al cerrar sesión: ', error)
    throw new Error(error.message)
  }

  updateUserData({
    id: null,
    email: null,
    name: null,
  })
}

export function subscribeToAuthStateChanges(observer) {
  observers.push(observer)
  notify(observer)
}

function notify(observer) {
  observer({ ...userData })
}

function notifyAll() {
  observers.forEach((observer) => notify(observer))
}

function updateUserData(newData) {
  userData = {
    ...userData,
    ...newData,
  }

  notifyAll()

  if (userData.id !== null) {
    localStorage.setItem('user', JSON.stringify(userData))
  } else {
    localStorage.removeItem('user')
  }
}
