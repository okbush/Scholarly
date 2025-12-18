import type { SupabaseClient } from "@supabase/supabase-js"
import { AuthService, type IAuthService } from "../../core/services/AuthService"
import { PostService, type IPostService } from "../../core/services/PostService"
import { UserService, type IUserService } from "../../core/services/UserService"
import { CommentService, type ICommentService } from "../../core/services/CommentService"
import { SupabaseUserRepository } from "../repositories/SupabaseUserRepository"
import { SupabasePostRepository } from "../repositories/SupabasePostRepository"
import { SupabaseCommentRepository } from "../repositories/SupabaseCommentRepository"

// Factory Pattern
// Singleton
export class ServiceFactory {
  // Singleton
  // Encapsulation
  private static instance: ServiceFactory
  private supabaseClient: SupabaseClient

  // Singleton
  private constructor(supabaseClient: SupabaseClient) {
    this.supabaseClient = supabaseClient
  }

  // Singleton
  public static getInstance(supabaseClient: SupabaseClient): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory(supabaseClient)
    }
    return ServiceFactory.instance
  }

  // Factory Pattern
  // Dependency Injection
  public createAuthService(): IAuthService {
    return new AuthService(this.supabaseClient)
  }

  // Factory Pattern
  // Dependency Injection
  public createPostService(): IPostService {
    const postRepository = new SupabasePostRepository(this.supabaseClient)
    return new PostService(postRepository)
  }

  // Factory Pattern
  // Dependency Injection
  public createUserService(): IUserService {
    const userRepository = new SupabaseUserRepository(this.supabaseClient)
    return new UserService(userRepository)
  }

  // Factory Pattern
  // Dependency Injection
  public createCommentService(): ICommentService {
    const commentRepository = new SupabaseCommentRepository(this.supabaseClient)
    return new CommentService(commentRepository)
  }
}
