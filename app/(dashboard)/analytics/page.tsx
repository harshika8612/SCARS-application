export const dynamic = 'force-dynamic'

import { AnalyticsCharts } from "@/components/analytics-charts"
import { SubjectProgress } from "@/components/subject-progress"
import { QuizHistory } from "@/components/quiz-history"
import { getAnalyticsData } from "@/lib/data"

export default async function AnalyticsPage() {
  const { subjects, concepts, attempts, quizzes } = await getAnalyticsData()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground">Track your learning progress and performance</p>
      </div>

      <div className="grid gap-8">
        <AnalyticsCharts concepts={concepts as any} attempts={attempts as any} />
        <div className="grid gap-8 lg:grid-cols-2">
          <SubjectProgress subjects={subjects as any} />
          <QuizHistory attempts={attempts as any} quizzes={quizzes as any} />
        </div>
      </div>
    </div>
  )
}
