import type { SupabaseClient } from "@supabase/supabase-js"
import type { User } from "../models/User"

// Abstraction
export interface IAuthService {
  signIn(email: string, password: string): Promise<User>
  signUp(
    email: string,
    password: string,
    userData: {
      displayName: string
      university?: string
      major?: string
      bio?: string
    },
  ): Promise<User>
  signOut(): Promise<void>
  getCurrentUser(): Promise<User | null>
  resetPassword(email: string): Promise<void>
}

// Polymorphism
export class AuthService implements IAuthService {
  // Encapsulation
  // Dependency Injection
  private supabase: SupabaseClient

  // Dependency Injection
  constructor(supabase: SupabaseClient) {
    this.supabase = supabase
  }

  async signIn(email: string, password: string): Promise<User> {
    const { data, error } = await this.supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw new Error(`Sign in failed: ${error.message}`)
    if (!data.user) throw new Error("No user returned")

    const user = await this.fetchUserProfile(data.user.id)

    return user
  }

  async signUp(
    email: string,
    password: string,
    userData: {
      displayName: string
      university?: string
      major?: string
      bio?: string
    },
  ): Promise<User> {
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
        displayName: userData.displayName,
        university: userData.university,
        major: userData.major,
        bio: userData.bio,
      }),
    })

    const result = await response.json()

    if (!response.ok) {
      throw new Error(`Sign up failed: ${result.error}`)
    }

    const user = await this.signIn(email, password)
    return user
  }

  async signOut(): Promise<void> {
    const { error } = await this.supabase.auth.signOut()
    if (error) throw new Error(`Sign out failed: ${error.message}`)
  }

  async getCurrentUser(): Promise<User | null> {
    const {
      data: { user },
      error,
    } = await this.supabase.auth.getUser()

    if (error || !user) return null

    try {
      return await this.fetchUserProfile(user.id)
    } catch {
      return null
    }
  }

  async resetPassword(email: string): Promise<void> {
    const { error } = await this.supabase.auth.resetPasswordForEmail(email)
    if (error) throw new Error(`Password reset failed: ${error.message}`)
  }

  // Encapsulation
  private async fetchUserProfile(userId: string): Promise<User> {
    const { data, error } = await this.supabase.from("profiles").select("*").eq("id", userId).single()

    if (error) throw new Error(`Failed to fetch user profile: ${error.message}`)

    const { User: UserClass } = await import("../models/User")
    return new UserClass(
      data.id,
      data.display_name || "Unknown User",
      data.avatar_url,
      data.university,
      data.major,
      data.bio,
      new Date(data.created_at),
    )
  }
}
