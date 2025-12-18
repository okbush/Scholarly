"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { FileText, BookOpen, HelpCircle, Lightbulb, Send } from "lucide-react"
import { cn } from "@/lib/utils"

interface CreatePostProps {
  userId: string
}

export function CreatePost({ userId }: CreatePostProps) {
  const [content, setContent] = useState("")
  const [postType, setPostType] = useState<"text" | "study_material" | "research" | "question">("text")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!content.trim()) return

    setIsSubmitting(true)
    const supabase = createClient()

    try {
      const { error } = await supabase.from("posts").insert({
        author_id: userId,
        content: content.trim(),
        post_type: postType,
      })

      if (error) throw error

      setContent("")
      setPostType("text")
      router.refresh()
    } catch (error) {
      console.error("Error creating post:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const postTypeOptions = [
    { type: "text" as const, icon: FileText, label: "Text Post", color: "text-blue-500" },
    { type: "study_material" as const, icon: BookOpen, label: "Study Material", color: "text-green-500" },
    { type: "research" as const, icon: Lightbulb, label: "Research", color: "text-amber-500" },
    { type: "question" as const, icon: HelpCircle, label: "Question", color: "text-purple-500" },
  ]

  return (
    <Card className="mb-6 border-2 shadow-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">Share with the community</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <Textarea
              placeholder="Share your knowledge, ask questions, or discuss academic topics..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="resize-none border-2 focus-visible:ring-2"
            />

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Post Type</Label>
              <RadioGroup
                value={postType}
                onValueChange={(value) => setPostType(value as typeof postType)}
                className="grid grid-cols-2 gap-3"
              >
                {postTypeOptions.map(({ type, icon: Icon, label, color }) => (
                  <div key={type}>
                    <RadioGroupItem value={type} id={type} className="peer sr-only" />
                    <Label
                      htmlFor={type}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl border-2 p-4 transition-all hover:bg-muted/50",
                        "peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5",
                      )}
                    >
                      <Icon className={cn("h-5 w-5", postType === type && color)} />
                      <span className="text-sm font-medium">{label}</span>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || !content.trim()}
              className="w-full gap-2 font-semibold shadow-lg shadow-primary/25"
            >
              <Send className="h-4 w-4" />
              {isSubmitting ? "Posting..." : "Share Post"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
