import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// DELETE /api/posts/[postId] - Delete a post
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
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

    // Check if post belongs to user
    const { data: post } = await supabase.from("posts").select("author_id").eq("id", postId).single()

    if (!post || post.author_id !== user.id) {
      return NextResponse.json({ error: "Forbidden - You can only delete your own posts" }, { status: 403 })
    }

    // Delete the post
    const { error } = await supabase.from("posts").delete().eq("id", postId)

    if (error) {
      throw error
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Delete post error:", error)
    return NextResponse.json({ error: error.message || "Failed to delete post" }, { status: 500 })
  }
}
