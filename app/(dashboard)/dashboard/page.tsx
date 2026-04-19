export const dynamic = 'force-dynamic'

import { DashboardStats } from "@/components/dashboard-stats"
import { RecentActivity } from "@/components/recent-activity"
import { ReadinessOverview } from "@/components/readiness-overview"
import { getDashboardData } from "@/lib/data"

export default async function DashboardPage() {
  const { subjects, concepts, quizzes, attempts } = await getDashboardData()

  const stats = {
    totalSubjects: subjects.length,
    totalConcepts: concepts.length,
    masteredConcepts: concepts.filter((c) => c.status === "mastered").length,
    quizzesTaken: attempts.length,
    averageScore:
      attempts.length > 0
        ? Math.round(
            attempts.reduce(
              (acc, a) => acc + (a.score / a.total_questions) * 100,
              0
            ) / attempts.length
          )
        : 0,
  }

  const conceptsByStatus = {
    not_started: concepts.filter((c) => c.status === "not_started").length,
    learning: concepts.filter((c) => c.status === "learning").length,
    understood: concepts.filter((c) => c.status === "understood").length,
    mastered: concepts.filter((c) => c.status === "mastered").length,
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Track your learning progress and readiness</p>
      </div>

      <DashboardStats stats={stats} />

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <ReadinessOverview conceptsByStatus={conceptsByStatus} totalConcepts={concepts.length} />
        <RecentActivity attempts={attempts} quizzes={quizzes} />
      </div>
    </div>
  )
}
