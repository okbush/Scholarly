import type { Comment } from "../models/Comment"
import type { IRepository } from "./IRepository"

// Abstraction
// Inheritance
export interface ICommentRepository extends IRepository<Comment> {
  getByPostId(postId: string): Promise<Comment[]>
  getByAuthorId(authorId: string): Promise<Comment[]>
}
