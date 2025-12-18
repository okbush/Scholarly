import type { SupabaseClient } from "@supabase/supabase-js"
import type { ICommentRepository } from "../../core/repositories/ICommentRepository"
import { Comment } from "../../core/models/Comment"

// Polymorphism
export class SupabaseCommentRepository implements ICommentRepository {
  // Encapsulation
  // Dependency Injection
  private supabase: SupabaseClient

  // Dependency Injection
  constructor(supabase: SupabaseClient) {
    this.supabase = supabase
  }

  async getById(id: string): Promise<Comment | null> {
    const { data, error } = await this.supabase
      .from("comments")
      .select(`
        *,
        profiles:author_id (display_name)
      `)
      .eq("id", id)
      .single()

    if (error || !data) return null

    return new Comment(
      data.id,
      data.post_id,
      data.author_id,
      data.profiles?.display_name || "Unknown",
      data.content,
      0,
      new Date(data.created_at),
    )
  }

  async getAll(): Promise<Comment[]> {
    const { data, error } = await this.supabase
      .from("comments")
      .select(`
        *,
        profiles:author_id (display_name)
      `)
      .order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) =>
        new Comment(
          item.id,
          item.post_id,
          item.author_id,
          item.profiles?.display_name || "Unknown",
          item.content,
          0,
          new Date(item.created_at),
        ),
    )
  }

  async getByPostId(postId: string): Promise<Comment[]> {
    const { data, error } = await this.supabase
      .from("comments")
      .select(`
        *,
        profiles:author_id (display_name)
      `)
      .eq("post_id", postId)
      .order("created_at", { ascending: true })

    if (error || !data) return []

    return data.map(
      (item) =>
        new Comment(
          item.id,
          item.post_id,
          item.author_id,
          item.profiles?.display_name || "Unknown",
          item.content,
          0,
          new Date(item.created_at),
        ),
    )
  }

  async getByAuthorId(authorId: string): Promise<Comment[]> {
    const { data, error } = await this.supabase
      .from("comments")
      .select(`
        *,
        profiles:author_id (display_name)
      `)
      .eq("author_id", authorId)
      .order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) =>
        new Comment(
          item.id,
          item.post_id,
          item.author_id,
          item.profiles?.display_name || "Unknown",
          item.content,
          0,
          new Date(item.created_at),
        ),
    )
  }

  async create(comment: Comment): Promise<Comment> {
    const { data, error } = await this.supabase
      .from("comments")
      .insert({
        post_id: comment.postId,
        author_id: comment.authorId,
        content: comment.content,
      })
      .select(`
        *,
        profiles:author_id (display_name)
      `)
      .single()

    if (error) throw new Error(`Failed to create comment: ${error.message}`)

    return new Comment(
      data.id,
      data.post_id,
      data.author_id,
      data.profiles?.display_name || "Unknown",
      data.content,
      0,
      new Date(data.created_at),
    )
  }

  async update(id: string, commentData: Partial<Comment>): Promise<Comment> {
    const updateData: any = {}

    if (commentData.content !== undefined) updateData.content = commentData.content

    const { data, error } = await this.supabase
      .from("comments")
      .update(updateData)
      .eq("id", id)
      .select(`
        *,
        profiles:author_id (display_name)
      `)
      .single()

    if (error) throw new Error(`Failed to update comment: ${error.message}`)

    return new Comment(
      data.id,
      data.post_id,
      data.author_id,
      data.profiles?.display_name || "Unknown",
      data.content,
      0,
      new Date(data.created_at),
    )
  }

  async delete(id: string): Promise<boolean> {
    const { error } = await this.supabase.from("comments").delete().eq("id", id)
    return !error
  }
}
