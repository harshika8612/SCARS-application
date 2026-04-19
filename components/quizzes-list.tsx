"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileQuestion, Play, Trash2 } from "lucide-react"

import { useRouter } from "next/navigation"
import type { Quiz, Question, Subject } from "@/lib/types"

interface QuizzesListProps {
  quizzes: (Quiz & { questions: Question[]; subject: Subject | null })[]
}

export function QuizzesList({ quizzes }: QuizzesListProps) {
  const router = useRouter()


  const handleDelete = async (e: React.MouseEvent, quizId: string) => {
    e.preventDefault()
    e.stopPropagation()
    if (!confirm("Are you sure you want to delete this quiz?")) return
    
    const res = await fetch(`/api/quizzes/${quizId}`, { method: "DELETE" })
    if (!res.ok && res.status !== 204) {
      alert("Failed to delete quiz.")
      return
    }
    router.refresh()
  }

  if (quizzes.length === 0) {
    return (
      <Card>
        <CardContent className="flex h-64 flex-col items-center justify-center gap-4 text-center">
          <FileQuestion className="h-12 w-12 text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">No quizzes yet</p>
            <p className="text-sm text-muted-foreground">
              Create your first quiz to test your knowledge
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {quizzes.map((quiz) => (
        <Card key={quiz.id} className="group relative">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <FileQuestion className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">{quiz.title}</CardTitle>
                  {quiz.subject && (
                    <p className="text-sm text-muted-foreground">{quiz.subject.name}</p>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive"
                onClick={(e) => handleDelete(e, quiz.id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {quiz.description && (
              <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                {quiz.description}
              </p>
            )}
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {quiz.questions?.length || 0} questions
              </span>
              <Link href={`/quizzes/${quiz.id}`}>
                <Button size="sm" className="gap-2">
                  <Play className="h-3 w-3" />
                  Start
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
