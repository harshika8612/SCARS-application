export const dynamic = 'force-dynamic'

import { QuizzesList } from "@/components/quizzes-list"
import { CreateQuizDialog } from "@/components/create-quiz-dialog"
import { getQuizzesWithDetails, getSubjectsSorted } from "@/lib/data"

export default async function QuizzesPage() {
  const [quizzes, subjects] = await Promise.all([
    getQuizzesWithDetails(),
    getSubjectsSorted(),
  ])

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Quizzes</h1>
          <p className="text-muted-foreground">Test your knowledge with self-assessments</p>
        </div>
        <CreateQuizDialog subjects={subjects as any} />
      </div>

      <QuizzesList quizzes={quizzes as any} />
    </div>
  )
}
