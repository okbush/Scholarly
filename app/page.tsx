import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, Users, MessageSquare, Lightbulb, GraduationCap, Award, TrendingUp } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-blue-600">
              <BookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Scholarly
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="font-medium">
                Login
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="font-medium shadow-lg shadow-primary/25">Sign Up</Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5" />
        <div className="container relative mx-auto px-4 py-24 md:py-32 lg:px-8 lg:py-40">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/50 px-4 py-1.5 text-sm backdrop-blur-sm">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span className="font-medium">Where Academic Minds Connect</span>
            </div>
            <h1 className="text-balance text-5xl font-bold tracking-tight md:text-6xl lg:text-7xl">
              The Academic{" "}
              <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Social Network
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground md:text-xl">
              Connect with fellow students, share knowledge, and build a community around learning. Join thousands of
              scholars collaborating worldwide.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link href="/auth/sign-up">
                <Button size="lg" className="w-full font-semibold shadow-xl shadow-primary/25 sm:w-auto">
                  Get Started Free
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline" className="w-full border-2 font-semibold sm:w-auto bg-transparent">
                  Explore Feed
                </Button>
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-12">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">1,000+</p>
                  <p className="text-sm text-muted-foreground">Active Students</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">50+</p>
                  <p className="text-sm text-muted-foreground">Universities</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">10k+</p>
                  <p className="text-sm text-muted-foreground">Posts Shared</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/30 py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center">
            <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Built for Academic Excellence</h2>
            <p className="mt-4 text-pretty text-muted-foreground md:text-lg">
              Everything you need to collaborate and grow as a scholar
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="group relative overflow-hidden rounded-2xl border bg-background p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-transform group-hover:scale-110">
                  <BookOpen className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Share Knowledge</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  Post study materials, research insights, and academic discussions
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border bg-background p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-transform group-hover:scale-110">
                  <Users className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Connect</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  Build meaningful connections with students from around the world
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border bg-background p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-transform group-hover:scale-110">
                  <MessageSquare className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">Engage</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  Comment and discuss on posts that spark your intellectual curiosity
                </p>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-2xl border bg-background p-8 shadow-sm transition-all hover:shadow-xl hover:shadow-primary/5">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 transition-transform group-hover:scale-110">
                  <Lightbulb className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-6 text-xl font-semibold">React</h3>
                <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
                  Express your appreciation with meaningful academic reactions
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-blue-500/10" />
        <div className="container relative mx-auto px-4 lg:px-8">
          <div className="flex flex-col items-center rounded-3xl border bg-background/50 p-12 text-center backdrop-blur-sm lg:p-16">
            <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">Ready to Join the Community?</h2>
            <p className="mt-4 max-w-xl text-balance leading-relaxed text-muted-foreground md:text-lg">
              Start sharing your knowledge and connecting with fellow scholars today. It's free to join.
            </p>
            <Link href="/auth/sign-up" className="mt-8">
              <Button size="lg" className="font-semibold shadow-xl shadow-primary/25">
                Create Your Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t bg-muted/30 py-12">
        <div className="container mx-auto px-4 text-center lg:px-8">
          <div className="mb-4 inline-flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-600">
              <BookOpen className="h-4 w-4 text-white" />
            </div>
            <span className="font-bold">Scholarly</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2025 Scholarly. Building a better academic community.</p>
        </div>
      </footer>
    </div>
  )
}
