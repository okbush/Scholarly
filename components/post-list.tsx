import { createClient } from "@/lib/supabase/server"
import { PostCard } from "@/components/post-card"

interface PostListProps {
  userId: string
}

export async function PostList({ userId }: PostListProps) {
  const supabase = await createClient()

  const { data: posts, error } = await supabase
    .from("posts")
    .select(`
      *,
      profiles:author_id (
        display_name,
        university,
        avatar_url
      ),
      comments (count),
      reactions (
        id,
        reaction_type,
        user_id
      )
    `)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching posts:", error)
    return <div className="text-center text-muted-foreground py-8">Error loading posts</div>
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-12">
        <p className="text-lg">No posts yet</p>
        <p className="text-sm mt-2">Be the first to share something!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} currentUserId={userId} />
      ))}
    </div>
  )
}
