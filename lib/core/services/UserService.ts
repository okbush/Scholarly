import type { IUserRepository } from "../repositories/IUserRepository"
import type { User } from "../models/User"

export interface IUserService {
  getUser(userId: string): Promise<User | null>
  getUserByEmail(email: string): Promise<User | null>
  updateProfile(
    userId: string,
    data: Partial<{
      displayName: string
      university: string
      major: string
      bio: string
    }>,
  ): Promise<User>
  validateProfileData(data: {
    displayName?: string
    university?: string
    major?: string
    bio?: string
  }): { valid: boolean; errors: string[] }
}

export class UserService implements IUserService {
  private userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository
  }

  async getUser(userId: string): Promise<User | null> {
    return await this.userRepository.getById(userId)
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return await this.userRepository.getByEmail(email)
  }

  async updateProfile(
    userId: string,
    data: Partial<{
      displayName: string
      university: string
      major: string
      bio: string
    }>,
  ): Promise<User> {
    const validation = this.validateProfileData(data)

    if (!validation.valid) {
      throw new Error(`Invalid profile data: ${validation.errors.join(", ")}`)
    }

    return await this.userRepository.updateProfile(userId, data)
  }

  validateProfileData(data: {
    displayName?: string
    university?: string
    major?: string
    bio?: string
  }): { valid: boolean; errors: string[] } {
    const errors: string[] = []

    if (data.displayName !== undefined && data.displayName.trim().length === 0) {
      errors.push("Display name cannot be empty")
    }

    if (data.displayName !== undefined && data.displayName.length > 100) {
      errors.push("Display name is too long (max 100 characters)")
    }

    if (data.university !== undefined && data.university.length > 200) {
      errors.push("University name is too long (max 200 characters)")
    }

    if (data.major !== undefined && data.major.length > 200) {
      errors.push("Major is too long (max 200 characters)")
    }

    if (data.bio !== undefined && data.bio.length > 1000) {
      errors.push("Bio is too long (max 1000 characters)")
    }

    return {
      valid: errors.length === 0,
      errors,
    }
  }
}
