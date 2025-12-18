import type { IAuthService } from "../../core/services/AuthService"
import type { User } from "../../core/models/User"

// Encapsulation
export class AuthManager {
  // Encapsulation
  // Dependency Injection
  private authService: IAuthService
  private currentUser: User | null = null

  // Dependency Injection
  constructor(authService: IAuthService) {
    this.authService = authService
  }

  // Encapsulation
  async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      this.validateEmail(email)
      this.validatePassword(password)

      const user = await this.authService.signIn(email, password)
      this.currentUser = user

      return { success: true, user }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      }
    }
  }

  async register(
    email: string,
    password: string,
    repeatPassword: string,
    userData: {
      displayName: string
      university?: string
      major?: string
      bio?: string
    },
  ): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      this.validateEmail(email)
      this.validatePassword(password)

      if (password !== repeatPassword) {
        throw new Error("Passwords do not match")
      }

      if (!userData.displayName.trim()) {
        throw new Error("Display name is required")
      }

      const user = await this.authService.signUp(email, password, userData)

      this.currentUser = user

      return { success: true, user }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      }
    }
  }

  async logout(): Promise<{ success: boolean; error?: string }> {
    try {
      await this.authService.signOut()
      this.currentUser = null

      return { success: true }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : "An unexpected error occurred",
      }
    }
  }

  async loadCurrentUser(): Promise<User | null> {
    try {
      this.currentUser = await this.authService.getCurrentUser()
      return this.currentUser
    } catch (error) {
      return null
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser
  }

  // Encapsulation
  private validateEmail(email: string): void {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw new Error("Invalid email format")
    }
  }

  private validatePassword(password: string): void {
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters long")
    }
  }
}
