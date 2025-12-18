import type { IPostRepository } from "../repositories/IPostRepository"
import type { Post } from "../models/Post"

// Abstraction
export interface IPostService {
  createPost(authorId: string, authorName: string, content: string): Promise<Post>
  getPost(postId: string): Promise<Post | null>
  getFeed(limit?: number, offset?: number): Promise<Post[]>
  getUserPosts(userId: string): Promise<Post[]>
  updatePost(postId: string, content: string): Promise<Post>
  deletePost(postId: string): Promise<boolean>
  likePost(postId: string): Promise<Post>
  unlikePost(postId: string): Promise<Post>
}

// Polymorphism
export class PostService implements IPostService {
  // Encapsulation
  // Dependency Injection
  private postRepository: IPostRepository

  // Dependency Injection
  constructor(postRepository: IPostRepository) {
    this.postRepository = postRepository
  }

  // Encapsulation
  async createPost(authorId: string, authorName: string, content: string): Promise<Post> {
    if (!content.trim()) {
      throw new Error("Post content cannot be empty")
    }

    if (content.length > 5000) {
      throw new Error("Post content is too long (max 5000 characters)")
    }

    const { Post: PostClass } = await import("../models/Post")
    const newPost = new PostClass(crypto.randomUUID(), authorId, authorName, content.trim())

    return await this.postRepository.create(newPost)
  }

  async getPost(postId: string): Promise<Post | null> {
    return await this.postRepository.getById(postId)
  }

  async getFeed(limit = 50, offset = 0): Promise<Post[]> {
    return await this.postRepository.getFeed(limit, offset)
  }

  async getUserPosts(userId: string): Promise<Post[]> {
    return await this.postRepository.getByAuthorId(userId)
  }

  async updatePost(postId: string, content: string): Promise<Post> {
    if (!content.trim()) {
      throw new Error("Post content cannot be empty")
    }

    const post = await this.postRepository.getById(postId)
    if (!post) {
      throw new Error("Post not found")
    }

    return await this.postRepository.update(postId, { content: content.trim() } as Partial<Post>)
  }

  async deletePost(postId: string): Promise<boolean> {
    return await this.postRepository.delete(postId)
  }

  async likePost(postId: string): Promise<Post> {
    return await this.postRepository.incrementLikes(postId)
  }

  async unlikePost(postId: string): Promise<Post> {
    return await this.postRepository.decrementLikes(postId)
  }
}
