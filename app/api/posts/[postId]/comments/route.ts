import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// GET /api/posts/[postId]/comments - Get comments for a post
export async function GET(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  try {
    const supabase = await createClient()
    const { postId } = await params

    const { data: comments, error } = await supabase
      .from("comments")
      .select(`
        *,
        profiles:author_id (
          display_name,
          avatar_url
        )
      `)
      .eq("post_id", postId)
      .order("created_at", { ascending: true })

    if (error) throw error

    return NextResponse.json({ comments })
  } catch (error: any) {
    console.error("Get comments error:", error)
    return NextResponse.json({ error: error.message || "Failed to fetch comments" }, { status: 500 })
  }
}

// POST /api/posts/[postId]/comments - Create a new comment
export async function POST(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { postId } = await params
    const body = await request.json()
    const { content } = body

    if (!content || !content.trim()) {
      return NextResponse.json({ error: "Comment content is required" }, { status: 400 })
    }

    if (!postId) {
      return NextResponse.json({ error: "Post ID is required" }, { status: 400 })
    }

    // Create comment
    const { data: comment, error } = await supabase
      .from("comments")
      .insert({
        post_id: postId,
        author_id: user.id,
        content: content.trim(),
      })
      .select(`
        *,
        profiles:author_id (
          display_name,
          avatar_url
        )
      `)
      .single()

    if (error) {
      throw error
    }

    return NextResponse.json({ comment })
  } catch (error: any) {
    console.error("Create comment error:", error)
    return NextResponse.json({ error: error.message || "Failed to create comment" }, { status: 500 })
  }
}
