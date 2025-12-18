import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { FeedHeader } from "@/components/feed-header"
import { CreatePost } from "@/components/create-post"
import { PostList } from "@/components/post-list"

export default async function FeedPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  if (!profile) {
    redirect("/auth/setup-profile")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <FeedHeader profile={profile} />
      <main className="container mx-auto max-w-3xl px-4 py-8">
        <CreatePost userId={user.id} />
        <PostList userId={user.id} />
      </main>
    </div>
  )
}
