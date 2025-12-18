import type { SupabaseClient } from "@supabase/supabase-js"
import type { IUserRepository } from "../../core/repositories/IUserRepository"
import { User } from "../../core/models/User"

// Polymorphism
export class SupabaseUserRepository implements IUserRepository {
  // Encapsulation
  // Dependency Injection
  private supabase: SupabaseClient

  // Dependency Injection
  constructor(supabase: SupabaseClient) {
    this.supabase = supabase
  }

  async getById(id: string): Promise<User | null> {
    const { data, error } = await this.supabase.from("profiles").select("*").eq("id", id).single()

    if (error || !data) return null

    return new User(
      data.id,
      data.display_name || "Unknown User",
      data.avatar_url,
      data.university,
      data.major,
      data.bio,
      new Date(data.created_at),
    )
  }

  async getByEmail(email: string): Promise<User | null> {
    const { data: authData } = await this.supabase.auth.getUser()
    if (!authData.user || authData.user.email !== email) return null

    return this.getById(authData.user.id)
  }

  async getAll(): Promise<User[]> {
    const { data, error } = await this.supabase.from("profiles").select("*").order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) =>
        new User(
          item.id,
          item.display_name || "Unknown User",
          item.avatar_url,
          item.university,
          item.major,
          item.bio,
          new Date(item.created_at),
        ),
    )
  }

  async create(user: User): Promise<User> {
    const { data, error } = await this.supabase
      .from("profiles")
      .insert({
        id: user.id,
        display_name: user.displayName,
        avatar_url: user.avatarUrl,
        university: user.university,
        major: user.major,
        bio: user.bio,
      })
      .select()
      .single()

    if (error) throw new Error(`Failed to create user profile: ${error.message}`)

    return new User(
      data.id,
      data.display_name,
      data.avatar_url,
      data.university,
      data.major,
      data.bio,
      new Date(data.created_at),
    )
  }

  async update(id: string, userData: Partial<User>): Promise<User> {
    const updateData: any = {}
    if (userData.displayName !== undefined) updateData.display_name = userData.displayName
    if (userData.avatarUrl !== undefined) updateData.avatar_url = userData.avatarUrl
    if (userData.university !== undefined) updateData.university = userData.university
    if (userData.major !== undefined) updateData.major = userData.major
    if (userData.bio !== undefined) updateData.bio = userData.bio

    const { data, error } = await this.supabase.from("profiles").update(updateData).eq("id", id).select().single()

    if (error) throw new Error(`Failed to update user profile: ${error.message}`)

    return new User(
      data.id,
      data.display_name,
      data.avatar_url,
      data.university,
      data.major,
      data.bio,
      new Date(data.created_at),
    )
  }

  async updateProfile(
    userId: string,
    profileData: Partial<{
      displayName: string
      avatarUrl: string | null
      university: string | null
      major: string | null
      bio: string | null
    }>,
  ): Promise<User> {
    const updateData: any = {}
    if (profileData.displayName !== undefined) updateData.display_name = profileData.displayName
    if (profileData.avatarUrl !== undefined) updateData.avatar_url = profileData.avatarUrl
    if (profileData.university !== undefined) updateData.university = profileData.university
    if (profileData.major !== undefined) updateData.major = profileData.major
    if (profileData.bio !== undefined) updateData.bio = profileData.bio

    const { data, error } = await this.supabase.from("profiles").update(updateData).eq("id", userId).select().single()

    if (error) throw new Error(`Failed to update profile: ${error.message}`)

    return new User(
      data.id,
      data.display_name,
      data.avatar_url,
      data.university,
      data.major,
      data.bio,
      new Date(data.created_at),
    )
  }

  async delete(id: string): Promise<boolean> {
    const { error } = await this.supabase.from("profiles").delete().eq("id", id)
    return !error
  }
}
