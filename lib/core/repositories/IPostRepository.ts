import type { IRepository } from "./IRepository"
import type { Post } from "../models/Post"

// Abstraction
// Inheritance
export interface IPostRepository extends IRepository<Post> {
  getByAuthorId(authorId: string): Promise<Post[]>
  getFeed(limit?: number, offset?: number): Promise<Post[]>
  incrementLikes(postId: string): Promise<Post>
  decrementLikes(postId: string): Promise<Post>
}
