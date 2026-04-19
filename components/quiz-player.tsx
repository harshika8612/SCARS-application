"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { Quiz, Question, Subject } from "@/lib/types"

interface QuizPlayerProps {
  quiz: Quiz & { questions: Question[]; subject: Subject | null }
}

export function QuizPlayer({ quiz }: QuizPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [showResult, setShowResult] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()

  const currentQuestion = quiz.questions[currentIndex]
  const progress = ((currentIndex + 1) / quiz.questions.length) * 100
  const selectedAnswer = answers[currentQuestion.id]
  const isAnswered = selectedAnswer !== undefined

  const handleAnswer = (optionIndex: number) => {
    if (showResult) return
    setAnswers({ ...answers, [currentQuestion.id]: optionIndex })
  }

  const handleNext = () => {
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowResult(false)
    }
  }

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setShowResult(false)
    }
  }

  const handleCheck = () => {
    setShowResult(true)
  }

  const handleSubmit = async () => {
    const score = quiz.questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correct_answer ? 1 : 0)
    }, 0)

    // Submit quiz attempt via API
    await fetch("/api/quiz-attempts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quiz_id: quiz.id,
        score,
        total_questions: quiz.questions.length,
        answers,
      }),
    })

    setSubmitted(true)
  }

  const allAnswered = quiz.questions.every(q => answers[q.id] !== undefined)
  const score = quiz.questions.reduce((acc, q) => {
    return acc + (answers[q.id] === q.correct_answer ? 1 : 0)
  }, 0)
  const percentage = Math.round((score / quiz.questions.length) * 100)

  if (submitted) {
    return (
      <div className="flex min-h-screen items-center justify-center p-8">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl">Quiz Complete!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className={`text-6xl font-bold ${percentage >= 70 ? "text-emerald-600" : percentage >= 50 ? "text-amber-600" : "text-destructive"}`}>
              {percentage}%
            </div>
            <p className="text-lg text-muted-foreground">
              You scored {score} out of {quiz.questions.length}
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/quizzes">
                <Button variant="outline">Back to Quizzes</Button>
              </Link>
              <Link href="/analytics">
                <Button>View Analytics</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Link href="/quizzes">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Quizzes
            </Button>
          </Link>
        </div>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-foreground">{quiz.title}</h1>
            <span className="text-sm text-muted-foreground">
              Question {currentIndex + 1} of {quiz.questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="text-xl font-medium">
              {currentQuestion.question_text}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => {
                const isSelected = selectedAnswer === index
                const isCorrect = index === currentQuestion.correct_answer
                const showCorrectness = showResult && isSelected

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showResult}
                    className={`w-full flex items-center gap-3 rounded-lg border p-4 text-left transition-all ${
                      isSelected
                        ? showResult
                          ? isCorrect
                            ? "border-emerald-500 bg-emerald-50"
                            : "border-destructive bg-destructive/10"
                          : "border-primary bg-primary/5"
                        : showResult && isCorrect
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 ${
                      isSelected
                        ? showResult
                          ? isCorrect
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-destructive bg-destructive text-white"
                          : "border-primary bg-primary text-primary-foreground"
                        : "border-muted-foreground"
                    }`}>
                      {showCorrectness ? (
                        isCorrect ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />
                      ) : (
                        String.fromCharCode(65 + index)
                      )}
                    </div>
                    <span className="text-foreground">{option}</span>
                  </button>
                )
              })}
            </div>

            {showResult && currentQuestion.explanation && (
              <div className="mt-6 rounded-lg bg-muted p-4">
                <p className="text-sm font-medium text-foreground mb-1">Explanation:</p>
                <p className="text-sm text-muted-foreground">{currentQuestion.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous
          </Button>

          <div className="flex gap-2">
            {!showResult && isAnswered && (
              <Button variant="secondary" onClick={handleCheck}>
                Check Answer
              </Button>
            )}
            
            {currentIndex === quiz.questions.length - 1 ? (
              <Button onClick={handleSubmit} disabled={!allAnswered}>
                Submit Quiz
              </Button>
            ) : (
              <Button onClick={handleNext} disabled={!isAnswered}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
