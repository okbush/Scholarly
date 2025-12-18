// Server-side API route for sign-up with auto-confirmation
import { type NextRequest, NextResponse } from "next/server"
import { getAdminClient } from "@/lib/supabase/admin"

export async function POST(request: NextRequest) {
  try {
    const { email, password, displayName, university, major, bio } = await request.json()

    const adminClient = getAdminClient()

    const { data: authData, error: authError } = await adminClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm email
      user_metadata: {
        display_name: displayName,
        university: university || "",
        major: major || "",
        bio: bio || "",
      },
    })

    if (authError) {
      return NextResponse.json({ error: authError.message }, { status: 400 })
    }

    if (!authData.user) {
      return NextResponse.json({ error: "No user returned" }, { status: 400 })
    }

    const { error: profileError } = await adminClient.from("profiles").upsert({
      id: authData.user.id,
      display_name: displayName,
      university: university || null,
      major: major || null,
      bio: bio || null,
      avatar_url: null,
    })

    if (profileError) {
      // If profile creation fails, still return success but log the error
      console.error("Profile creation error:", profileError)
    }

    return NextResponse.json({
      success: true,
      userId: authData.user.id,
      email: authData.user.email,
    })
  } catch (error) {
    console.error("Signup error:", error)
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unknown error" }, { status: 500 })
  }
}
