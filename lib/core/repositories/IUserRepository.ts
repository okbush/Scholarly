import type { IRepository } from "./IRepository"
import type { User } from "../models/User"

// Abstraction
// Inheritance
export interface IUserRepository extends IRepository<User> {
  getByEmail(email: string): Promise<User | null>
  updateProfile(
    userId: string,
    data: Partial<{
      displayName: string
      university: string
      major: string
      bio: string
    }>,
  ): Promise<User>
}
