import type { SupabaseClient } from "@supabase/supabase-js"
import type { IPostRepository } from "../../core/repositories/IPostRepository"
import { Post } from "../../core/models/Post"

// Polymorphism
export class SupabasePostRepository implements IPostRepository {
  // Encapsulation
  // Dependency Injection
  private supabase: SupabaseClient

  // Dependency Injection
  constructor(supabase: SupabaseClient) {
    this.supabase = supabase
  }

  async getById(id: string): Promise<Post | null> {
    const { data, error } = await this.supabase.from("posts").select("*").eq("id", id).single()

    if (error || !data) return null

    return new Post(
      data.id,
      data.author_id,
      data.content,
      data.post_type,
      data.tags || [],
      new Date(data.created_at),
      new Date(data.updated_at),
    )
  }

  async getAll(): Promise<Post[]> {
    const { data, error } = await this.supabase.from("posts").select("*").order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) =>
        new Post(
          item.id,
          item.author_id,
          item.content,
          item.post_type,
          item.tags || [],
          new Date(item.created_at),
          new Date(item.updated_at),
        ),
    )
  }

  async getByAuthorId(authorId: string): Promise<Post[]> {
    const { data, error } = await this.supabase
      .from("posts")
      .select("*")
      .eq("author_id", authorId)
      .order("created_at", { ascending: false })

    if (error || !data) return []

    return data.map(
      (item) =>
        new Post(
          item.id,
          item.author_id,
          item.content,
          item.post_type,
          item.tags || [],
          new Date(item.created_at),
          new Date(item.updated_at),
        ),
    )
  }

  async getFeed(limit = 50, offset = 0): Promise<Post[]> {
    const { data, error } = await this.supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false })
      .range(offset, offset + limit - 1)

    if (error || !data) return []

    return data.map(
      (item) =>
        new Post(
          item.id,
          item.author_id,
          item.content,
          item.post_type,
          item.tags || [],
          new Date(item.created_at),
          new Date(item.updated_at),
        ),
    )
  }

  async create(post: Post): Promise<Post> {
    const { data, error } = await this.supabase
      .from("posts")
      .insert({
        author_id: post.authorId,
        content: post.content,
        post_type: post.postType,
        tags: post.tags,
      })
      .select()
      .single()

    if (error) throw new Error(`Failed to create post: ${error.message}`)

    return new Post(
      data.id,
      data.author_id,
      data.content,
      data.post_type,
      data.tags || [],
      new Date(data.created_at),
      new Date(data.updated_at),
    )
  }

  async update(id: string, postData: Partial<Post>): Promise<Post> {
    const updateData: any = { updated_at: new Date().toISOString() }

    if (postData.content !== undefined) updateData.content = postData.content
    if (postData.postType !== undefined) updateData.post_type = postData.postType
    if (postData.tags !== undefined) updateData.tags = postData.tags

    const { data, error } = await this.supabase.from("posts").update(updateData).eq("id", id).select().single()

    if (error) throw new Error(`Failed to update post: ${error.message}`)

    return new Post(
      data.id,
      data.author_id,
      data.content,
      data.post_type,
      data.tags || [],
      new Date(data.created_at),
      new Date(data.updated_at),
    )
  }

  async incrementLikes(postId: string): Promise<Post> {
    const {
      data: { user },
    } = await this.supabase.auth.getUser()
    if (!user) throw new Error("User not authenticated")

    await this.supabase.from("reactions").insert({
      post_id: postId,
      user_id: user.id,
      reaction_type: "like",
    })

    return (await this.getById(postId)) as Post
  }

  async decrementLikes(postId: string): Promise<Post> {
    const {
      data: { user },
    } = await this.supabase.auth.getUser()
    if (!user) throw new Error("User not authenticated")

    await this.supabase
      .from("reactions")
      .delete()
      .eq("post_id", postId)
      .eq("user_id", user.id)
      .eq("reaction_type", "like")

    return (await this.getById(postId)) as Post
  }

  async delete(id: string): Promise<boolean> {
    const { error } = await this.supabase.from("posts").delete().eq("id", id)
    return !error
  }
}
