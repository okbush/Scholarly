import type { SupabaseClient } from "@supabase/supabase-js"
import type { IReactionRepository } from "../../core/repositories/IReactionRepository"
import { Reaction } from "../../core/models/Reaction"

export class SupabaseReactionRepository implements IReactionRepository {
  private supabase: SupabaseClient

  constructor(supabase: SupabaseClient) {
    this.supabase = supabase
  }

  async getById(id: string): Promise<Reaction | null> {
    const { data, error } = await this.supabase.from("reactions").select("*").eq("id", id).single()

    if (error || !data) return null

    return new Reaction(data.id, data.post_id, data.user_id, data.reaction_type, new Date(data.created_at))
  }

  async getAll(): Promise<Reaction[]> {
    const { data, error } = await this.supabase.from("reactions").select("*").order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) => new Reaction(item.id, item.post_id, item.user_id, item.reaction_type, new Date(item.created_at)),
    )
  }

  async getByPostId(postId: string): Promise<Reaction[]> {
    const { data, error } = await this.supabase
      .from("reactions")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) => new Reaction(item.id, item.post_id, item.user_id, item.reaction_type, new Date(item.created_at)),
    )
  }

  async getByUserId(userId: string): Promise<Reaction[]> {
    const { data, error } = await this.supabase
      .from("reactions")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) => new Reaction(item.id, item.post_id, item.user_id, item.reaction_type, new Date(item.created_at)),
    )
  }

  async getUserReactionForPost(userId: string, postId: string): Promise<Reaction | null> {
    const { data, error } = await this.supabase
      .from("reactions")
      .select("*")
      .eq("user_id", userId)
      .eq("post_id", postId)
      .single()

    if (error || !data) return null

    return new Reaction(data.id, data.post_id, data.user_id, data.reaction_type, new Date(data.created_at))
  }

  async create(reaction: Reaction): Promise<Reaction> {
    const { data, error } = await this.supabase
      .from("reactions")
      .insert({
        post_id: reaction.postId,
        user_id: reaction.userId,
        reaction_type: reaction.reactionType,
      })
      .select()
      .single()

    if (error) throw new Error(`Failed to create reaction: ${error.message}`)

    return new Reaction(data.id, data.post_id, data.user_id, data.reaction_type, new Date(data.created_at))
  }

  async update(id: string, reactionData: Partial<Reaction>): Promise<Reaction> {
    const { data, error } = await this.supabase
      .from("reactions")
      .update({
        reaction_type: reactionData.reactionType,
      })
      .eq("id", id)
      .select()
      .single()

    if (error) throw new Error(`Failed to update reaction: ${error.message}`)

    return new Reaction(data.id, data.post_id, data.user_id, data.reaction_type, new Date(data.created_at))
  }

  async delete(id: string): Promise<boolean> {
    const { error } = await this.supabase.from("reactions").delete().eq("id", id)
    return !error
  }

  async deleteUserReactionForPost(userId: string, postId: string): Promise<boolean> {
    const { error } = await this.supabase.from("reactions").delete().eq("user_id", userId).eq("post_id", postId)

    return !error
  }
}
