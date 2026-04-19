export const dynamic = 'force-dynamic'

import { notFound } from "next/navigation"
import { QuizPlayer } from "@/components/quiz-player"
import { getQuizById } from "@/lib/data"

export default async function QuizPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const quiz = await getQuizById(id)

  if (!quiz || !quiz.questions?.length) {
    notFound()
  }

  return <QuizPlayer quiz={quiz as any} />
}
