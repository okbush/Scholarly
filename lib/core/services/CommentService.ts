import type { ICommentRepository } from "../repositories/ICommentRepository"
import type { Comment } from "../models/Comment"

// Abstraction
export interface ICommentService {
  createComment(postId: string, authorId: string, authorName: string, content: string): Promise<Comment>
  getComment(commentId: string): Promise<Comment | null>
  getPostComments(postId: string): Promise<Comment[]>
  getUserComments(userId: string): Promise<Comment[]>
  updateComment(commentId: string, content: string): Promise<Comment>
  deleteComment(commentId: string): Promise<boolean>
}

// Polymorphism
export class CommentService implements ICommentService {
  // Encapsulation
  // Dependency Injection
  private commentRepository: ICommentRepository

  // Dependency Injection
  constructor(commentRepository: ICommentRepository) {
    this.commentRepository = commentRepository
  }

  // Encapsulation
  async createComment(postId: string, authorId: string, authorName: string, content: string): Promise<Comment> {
    if (!content.trim()) {
      throw new Error("Comment content cannot be empty")
    }

    if (content.length > 1000) {
      throw new Error("Comment is too long (max 1000 characters)")
    }

    const { Comment: CommentClass } = await import("../models/Comment")
    const newComment = new CommentClass(crypto.randomUUID(), postId, authorId, authorName, content.trim())

    return await this.commentRepository.create(newComment)
  }

  async getComment(commentId: string): Promise<Comment | null> {
    return await this.commentRepository.getById(commentId)
  }

  async getPostComments(postId: string): Promise<Comment[]> {
    return await this.commentRepository.getByPostId(postId)
  }

  async getUserComments(userId: string): Promise<Comment[]> {
    return await this.commentRepository.getByAuthorId(userId)
  }

  async updateComment(commentId: string, content: string): Promise<Comment> {
    if (!content.trim()) {
      throw new Error("Comment content cannot be empty")
    }

    const comment = await this.commentRepository.getById(commentId)
    if (!comment) {
      throw new Error("Comment not found")
    }

    return await this.commentRepository.update(commentId, { content: content.trim() } as Partial<Comment>)
  }

  async deleteComment(commentId: string): Promise<boolean> {
    return await this.commentRepository.delete(commentId)
  }
}
