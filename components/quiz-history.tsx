import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle } from "lucide-react"
import type { Quiz, QuizAttempt } from "@/lib/types"

interface QuizHistoryProps {
  attempts: QuizAttempt[]
  quizzes: Quiz[]
}

export function QuizHistory({ attempts, quizzes }: QuizHistoryProps) {
  const getQuizTitle = (quizId: string) => {
    const quiz = quizzes.find((q) => q.id === quizId)
    return quiz?.title || "Unknown Quiz"
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  if (attempts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Quiz History</CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center text-muted-foreground">
          Take quizzes to see your history
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quiz History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {attempts.slice(0, 10).map((attempt) => {
            const percentage = Math.round((attempt.score / attempt.total_questions) * 100)
            const passed = percentage >= 70

            return (
              <div
                key={attempt.id}
                className="flex items-center gap-3 rounded-lg border border-border p-3"
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-full ${passed ? "bg-emerald-100" : "bg-destructive/10"}`}>
                  {passed ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  ) : (
                    <XCircle className="h-4 w-4 text-destructive" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">
                    {getQuizTitle(attempt.quiz_id)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(attempt.completed_at)}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${passed ? "text-emerald-600" : "text-destructive"}`}>
                    {percentage}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {attempt.score}/{attempt.total_questions}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
