import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import type { Quiz, QuizAttempt } from "@/lib/types"

interface RecentActivityProps {
  attempts: QuizAttempt[]
  quizzes: Quiz[]
}

export function RecentActivity({ attempts, quizzes }: RecentActivityProps) {
  const getQuizTitle = (quizId: string) => {
    const quiz = quizzes.find((q) => q.id === quizId)
    return quiz?.title || "Unknown Quiz"
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (attempts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center text-muted-foreground">
          No quiz attempts yet. Take a quiz to see your activity!
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {attempts.map((attempt) => {
            const percentage = Math.round((attempt.score / attempt.total_questions) * 100)
            return (
              <div
                key={attempt.id}
                className="flex items-center gap-4 rounded-lg border border-border p-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{getQuizTitle(attempt.quiz_id)}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatDate(attempt.completed_at)}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${percentage >= 70 ? "text-emerald-600" : percentage >= 50 ? "text-amber-600" : "text-destructive"}`}>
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
