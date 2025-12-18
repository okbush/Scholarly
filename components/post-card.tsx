"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MessageSquare, Lightbulb, Heart, ThumbsUp, Sparkles, Trash2, Send } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Textarea } from "@/components/ui/textarea"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface PostCardProps {
  post: any
  currentUserId: string
}

export function PostCard({ post, currentUserId }: PostCardProps) {
  const router = useRouter()
  const [isReacting, setIsReacting] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [comments, setComments] = useState<any[]>([])
  const [newComment, setNewComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const reactions = post.reactions || []
  const reactionCounts = reactions.reduce((acc: any, r: any) => {
    acc[r.reaction_type] = (acc[r.reaction_type] || 0) + 1
    return acc
  }, {})

  const userReactions = reactions.filter((r: any) => r.user_id === currentUserId).map((r: any) => r.reaction_type)

  const handleReaction = async (reactionType: string) => {
    if (isReacting) return

    setIsReacting(true)
    const supabase = createClient()

    try {
      const hasReacted = userReactions.includes(reactionType)

      if (hasReacted) {
        await supabase
          .from("reactions")
          .delete()
          .eq("post_id", post.id)
          .eq("user_id", currentUserId)
          .eq("reaction_type", reactionType)
      } else {
        await supabase.from("reactions").insert({
          post_id: post.id,
          user_id: currentUserId,
          reaction_type: reactionType,
        })
      }

      router.refresh()
    } catch (error) {
      console.error("Error handling reaction:", error)
    } finally {
      setIsReacting(false)
    }
  }

  const loadComments = async () => {
    if (showComments) {
      setShowComments(false)
      return
    }

    try {
      const response = await fetch(`/api/posts/${post.id}/comments`)
      const data = await response.json()
      setComments(data.comments || [])
      setShowComments(true)
    } catch (error) {
      console.error("Error loading comments:", error)
    }
  }

  const handleSubmitComment = async () => {
    if (!newComment.trim() || isSubmitting) return

    setIsSubmitting(true)
    try {
      const response = await fetch(`/api/posts/${post.id}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: newComment }),
      })

      const data = await response.json()

      if (response.ok) {
        setComments([...comments, data.comment])
        setNewComment("")
        router.refresh()
      } else {
        alert(data.error || "Failed to post comment")
      }
    } catch (error) {
      console.error("Error submitting comment:", error)
      alert("Error submitting comment")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteComment = async (commentId: string) => {
    try {
      const response = await fetch(`/api/comments/${commentId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setComments(comments.filter((c) => c.id !== commentId))
        router.refresh()
      }
    } catch (error) {
      console.error("Error deleting comment:", error)
    }
  }

  const handleDeletePost = async () => {
    setIsDeleting(true)
    try {
      const response = await fetch(`/api/posts/${post.id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        router.refresh()
      }
    } catch (error) {
      console.error("Error deleting post:", error)
    } finally {
      setIsDeleting(false)
      setShowDeleteDialog(false)
    }
  }

  const reactionButtons = [
    { type: "like", icon: Heart, label: "Like", color: "text-red-500" },
    { type: "insightful", icon: Lightbulb, label: "Insightful", color: "text-amber-500" },
    { type: "helpful", icon: ThumbsUp, label: "Helpful", color: "text-green-500" },
    { type: "interesting", icon: Sparkles, label: "Interesting", color: "text-purple-500" },
  ]

  const isOwnPost = post.author_id === currentUserId

  return (
    <>
      <Card className="overflow-hidden transition-shadow hover:shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12 border-2 border-primary/10">
                <AvatarFallback className="bg-gradient-to-br from-primary to-blue-600 text-sm font-semibold text-white">
                  {getInitials(post.profiles.display_name)}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold leading-none">{post.profiles.display_name}</p>
                {post.profiles.university && (
                  <p className="mt-1.5 text-sm text-muted-foreground">{post.profiles.university}</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex flex-col items-end gap-2">
                <Badge variant="secondary" className="rounded-full px-3 text-xs font-medium">
                  {post.post_type.replace("_", " ")}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {formatDistanceToNow(new Date(post.created_at), { addSuffix: true })}
                </span>
              </div>
              {isOwnPost && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowDeleteDialog(true)}
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="whitespace-pre-wrap leading-relaxed text-foreground/90">{post.content}</p>
        </CardContent>
        <CardFooter className="flex flex-col gap-3 border-t bg-muted/20 pt-4">
          <div className="flex w-full flex-wrap gap-2">
            {reactionButtons.map(({ type, icon: Icon, label, color }) => {
              const count = reactionCounts[type] || 0
              const hasReacted = userReactions.includes(type)

              return (
                <Button
                  key={type}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleReaction(type)}
                  disabled={isReacting}
                  className={cn(
                    "gap-2 rounded-full transition-all",
                    hasReacted && "bg-primary/10",
                    hasReacted && color,
                  )}
                >
                  <Icon className={cn("h-4 w-4", hasReacted && "fill-current")} />
                  <span className="text-xs font-medium">{label}</span>
                  {count > 0 && (
                    <span className="rounded-full bg-background px-1.5 py-0.5 text-xs font-semibold">{count}</span>
                  )}
                </Button>
              )
            })}
          </div>

          <div className="w-full space-y-3 pt-2">
            <div className="flex gap-2">
              <Textarea
                placeholder="Write a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px] resize-none"
              />
              <Button
                onClick={handleSubmitComment}
                disabled={!newComment.trim() || isSubmitting}
                size="icon"
                className="h-[80px] w-12"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={loadComments}
              className="w-full gap-2 rounded-full font-medium bg-transparent"
            >
              <MessageSquare className="h-4 w-4" />
              {showComments ? "Hide" : "Show"} {post.comments?.[0]?.count || 0} Comments
            </Button>

            {showComments && (
              <div className="space-y-3">
                {comments.map((comment) => (
                  <div key={comment.id} className="rounded-lg bg-background p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-xs">
                            {getInitials(comment.profiles?.display_name || "Unknown")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold">{comment.profiles?.display_name || "Unknown"}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
                          </p>
                        </div>
                      </div>
                      {comment.author_id === currentUserId && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteComment(comment.id)}
                          className="h-6 w-6 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed">{comment.content}</p>
                  </div>
                ))}
                {comments.length === 0 && (
                  <p className="text-center text-sm text-muted-foreground py-4">No comments yet. Be the first!</p>
                )}
              </div>
            )}
          </div>
        </CardFooter>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Post</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this post? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeletePost}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
