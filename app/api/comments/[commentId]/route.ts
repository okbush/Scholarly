import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

// DELETE /api/comments/[commentId] - Delete a comment
export async function DELETE(request: NextRequest, { params }: { params: Promise<{ commentId: string }> }) {
  try {
    const supabase = await createClient()

    // Check authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { commentId } = await params

    // Check if comment belongs to user
    const { data: comment } = await supabase.from("comments").select("author_id").eq("id", commentId).single()

    if (!comment || comment.author_id !== user.id) {
      return NextResponse.json({ error: "Forbidden - You can only delete your own comments" }, { status: 403 })
    }

    // Delete the comment
    const { error } = await supabase.from("comments").delete().eq("id", commentId)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error: any) {
    console.error("Delete comment error:", error)
    return NextResponse.json({ error: error.message || "Failed to delete comment" }, { status: 500 })
  }
}
