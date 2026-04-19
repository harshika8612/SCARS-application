import Link from "next/link"
import { BookOpen, Brain, BarChart3, FileQuestion, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: BookOpen,
    title: "Subject Management",
    description: "Organize your learning by subjects and track concepts within each area of study.",
  },
  {
    icon: Brain,
    title: "Concept Tracking",
    description: "Mark concepts as Not Started, Learning, Understood, or Mastered to monitor progress.",
  },
  {
    icon: FileQuestion,
    title: "Self-Assessment Quizzes",
    description: "Create custom quizzes to test your knowledge and identify areas for improvement.",
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description: "Visualize your learning journey with detailed charts and performance metrics.",
  },
]

const benefits = [
  "Track understanding across multiple subjects",
  "Identify knowledge gaps quickly",
  "Prepare effectively for exams",
  "Monitor improvement over time",
  "Build confidence through self-assessment",
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <BookOpen className="h-4 w-4" />
            </div>
            <span className="text-lg font-semibold text-foreground">SCARS</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance">
            Student Concept Application Readiness System
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Track your learning progress, assess your understanding of concepts, and measure your readiness for exams and interviews with confidence.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/auth/sign-up">
              <Button size="lg" className="gap-2">
                Start Learning
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground">Everything you need to excel</h2>
            <p className="mt-4 text-muted-foreground">
              Comprehensive tools to track, assess, and improve your knowledge
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="border-0 shadow-sm">
                <CardHeader>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">
                Take control of your learning journey
              </h2>
              <p className="text-muted-foreground mb-8">
                SCARS helps students systematically track their understanding of concepts across subjects, making exam preparation more effective and less stressful.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-lg">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">Data Structures</span>
                    <span className="text-sm text-primary font-medium">85% Ready</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div className="h-full w-[85%] rounded-full bg-primary" />
                  </div>
                  <div className="grid grid-cols-4 gap-2 pt-2">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-muted-foreground">2</div>
                      <div className="text-xs text-muted-foreground">Not Started</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-amber-600">3</div>
                      <div className="text-xs text-muted-foreground">Learning</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">5</div>
                      <div className="text-xs text-muted-foreground">Understood</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-600">8</div>
                      <div className="text-xs text-muted-foreground">Mastered</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to track your readiness?</h2>
          <p className="text-primary-foreground/80 mb-8">
            Join SCARS today and take the first step towards mastering your subjects.
          </p>
          <Link href="/auth/sign-up">
            <Button size="lg" variant="secondary" className="gap-2">
              Get Started Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground">
              <BookOpen className="h-3 w-3" />
            </div>
            <span className="text-sm font-medium text-foreground">SCARS</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Student Concept Application Readiness System
          </p>
        </div>
      </footer>
    </div>
  )
}
