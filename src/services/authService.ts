import { supabase } from '../lib/supabaseClient'

export type SignUpPayload = {
  fullName: string
  email: string
  password: string
}

export type SignInPayload = {
  email: string
  password: string
}

export async function signUpWithProfile(payload: SignUpPayload) {
  const { fullName, email, password } = payload

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })

  if (error) {
    return { error }
  }

  if (data.user) {
    const { error: profileError } = await supabase.from('profiles').insert({
      id: data.user.id,
      full_name: fullName,
      email,
    })

    if (profileError) {
      return { error: profileError }
    }
  }

  return { data, error: null }
}

export async function signIn(payload: SignInPayload) {
  const { email, password } = payload

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  return { data, error }
}

