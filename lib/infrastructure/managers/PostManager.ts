import type { IPostService } from "../../core/services/PostService"
import type { Post } from "../../core/models/Post"

export class PostManager {
  private postService: IPostService
  private cachedPosts: Map<string, Post> = new Map()

  constructor(postService: IPostService) {
    this.postService = postService
  }

  async createPost(
    authorId: string,
    authorName: string,
    content: string,
  ): Promise<{ success: boolean; post?: Post; error?: string }> {
    try {
      const post = await this.postService.createPost(authorId, authorName, content)
      this.cachedPosts.set(post.id, post)

      return { success: true, post }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to create post",
      }
    }
  }

  async getPost(postId: string): Promise<Post | null> {
    // Check cache first
    if (this.cachedPosts.has(postId)) {
      return this.cachedPosts.get(postId)!
    }

    const post = await this.postService.getPost(postId)
    if (post) {
      this.cachedPosts.set(postId, post)
    }

    return post
  }

  async loadFeed(limit = 50, offset = 0): Promise<Post[]> {
    const posts = await this.postService.getFeed(limit, offset)

    // Update cache
    posts.forEach((post) => {
      this.cachedPosts.set(post.id, post)
    })

    return posts
  }

  async loadUserPosts(userId: string): Promise<Post[]> {
    const posts = await this.postService.getUserPosts(userId)

    // Update cache
    posts.forEach((post) => {
      this.cachedPosts.set(post.id, post)
    })

    return posts
  }

  async updatePost(postId: string, content: string): Promise<{ success: boolean; post?: Post; error?: string }> {
    try {
      const post = await this.postService.updatePost(postId, content)
      this.cachedPosts.set(postId, post)

      return { success: true, post }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to update post",
      }
    }
  }

  async deletePost(postId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const success = await this.postService.deletePost(postId)

      if (success) {
        this.cachedPosts.delete(postId)
      }

      return { success }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to delete post",
      }
    }
  }

  async likePost(postId: string): Promise<{ success: boolean; post?: Post; error?: string }> {
    try {
      const post = await this.postService.likePost(postId)
      this.cachedPosts.set(postId, post)

      return { success: true, post }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to like post",
      }
    }
  }

  async unlikePost(postId: string): Promise<{ success: boolean; post?: Post; error?: string }> {
    try {
      const post = await this.postService.unlikePost(postId)
      this.cachedPosts.set(postId, post)

      return { success: true, post }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "Failed to unlike post",
      }
    }
  }

  clearCache(): void {
    this.cachedPosts.clear()
  }
}
