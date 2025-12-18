"use client"

import { createClient, isSupabaseConfigured } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { BookOpen } from "lucide-react"

export default function SetupProfilePage() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const createProfile = async () => {
      if (!isSupabaseConfigured()) {
        setError("Supabase is not configured. Please set up your environment variables.")
        setIsLoading(false)
        return
      }

      try {
        const supabase = createClient()

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser()

        if (userError || !user) {
          router.push("/auth/login")
          return
        }

        // Check if profile already exists
        const { data: existingProfile } = await supabase.from("profiles").select("id").eq("id", user.id).single()

        if (existingProfile) {
          router.push("/feed")
          return
        }

        // Create profile from user metadata
        const { error: insertError } = await supabase.from("profiles").insert({
          id: user.id,
          display_name: user.user_metadata.display_name || "Scholar",
          university: user.user_metadata.university || null,
          major: user.user_metadata.major || null,
          bio: user.user_metadata.bio || null,
        })

        if (insertError) throw insertError

        router.push("/feed")
      } catch (error) {
        console.error("[v0] Profile creation error:", error)
        setError("Failed to create profile. Please try again.")
      } finally {
        setIsLoading(false)
      }
    }

    createProfile()
  }, [router])

  if (error) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <BookOpen className="mx-auto h-10 w-10 text-primary" />
            <CardTitle>Setup Error</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push("/auth/login")} className="w-full">
              Go to Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <BookOpen className="mx-auto h-10 w-10 text-primary animate-pulse" />
          <CardTitle>Setting Up Your Profile</CardTitle>
          <CardDescription>Please wait while we prepare your account...</CardDescription>
        </CardHeader>
      </Card>
    </div>
  )
}
