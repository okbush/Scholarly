"use client"

import type React from "react"
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client"
import { ServiceFactory } from "@/lib/infrastructure/factories/ServiceFactory"
import { AuthManager } from "@/lib/infrastructure/managers/AuthManager"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useMemo } from "react"
import { BookOpen } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const authManager = useMemo(() => {
    try {
      if (!isSupabaseConfigured()) {
        console.log("[v0] Supabase not configured")
        return null
      }
      const supabase = createClient()
      const factory = ServiceFactory.getInstance(supabase)
      const authService = factory.createAuthService()
      return new AuthManager(authService)
    } catch (err) {
      console.error("[v0] Failed to initialize auth manager:", err)
      return null
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    if (!authManager) {
      setError(
        "Authentication is not configured. Please set up your Supabase environment variables in the Vars section.",
      )
      setIsLoading(false)
      return
    }

    const result = await authManager.login(email, password)

    if (result.success) {
      router.push("/feed")
    } else {
      setError(result.error || "An error occurred")
    }

    setIsLoading(false)
  }

  if (!isSupabaseConfigured()) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Configuration Required</CardTitle>
            <CardDescription>Supabase authentication needs to be configured</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                To use authentication, please add the following environment variables in the <strong>Vars</strong>{" "}
                section of the sidebar:
              </p>
              <ul className="list-inside list-disc space-y-1 text-sm text-muted-foreground">
                <li>
                  <code className="rounded bg-muted px-1 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code>
                </li>
                <li>
                  <code className="rounded bg-muted px-1 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground">
                You can also connect Supabase integration from the <strong>Connect</strong> section.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen w-full items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center gap-2">
          <BookOpen className="h-10 w-10 text-primary" />
          <h1 className="text-2xl font-bold">Welcome Back</h1>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Login to Scholarly</CardTitle>
            <CardDescription>Enter your credentials to access your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin}>
              <div className="flex flex-col gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="scholar@university.edu"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                {error && <p className="text-sm text-red-500">{error}</p>}
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Logging in..." : "Login"}
                </Button>
              </div>
              <div className="mt-4 text-center text-sm">
                Don't have an account?{" "}
                <Link href="/auth/sign-up" className="underline underline-offset-4">
                  Sign up
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
