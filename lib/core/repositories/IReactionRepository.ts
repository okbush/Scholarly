import type { Reaction } from "../models/Reaction"
import type { IRepository } from "./IRepository"

export interface IReactionRepository extends IRepository<Reaction> {
  getByPostId(postId: string): Promise<Reaction[]>
  getByUserId(userId: string): Promise<Reaction[]>
  getUserReactionForPost(userId: string, postId: string): Promise<Reaction | null>
  deleteUserReactionForPost(userId: string, postId: string): Promise<boolean>
}
