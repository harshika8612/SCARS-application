"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus, Trash2, Wand2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
// Supabase import removed
// AUTH BYPASSED: Hardcoded fake user ID for testing
const FAKE_USER_ID = "00000000-0000-0000-0000-000000000000"
import type { Subject } from "@/lib/types"

interface CreateQuizDialogProps {
  subjects: Subject[]
}

interface QuestionForm {
  question_text: string
  options: string[]
  correct_answer: number
  explanation: string
}

export function CreateQuizDialog({ subjects }: CreateQuizDialogProps) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [subjectId, setSubjectId] = useState<string>("")
  const [topic, setTopic] = useState("")
  const [difficulty, setDifficulty] = useState("Medium")
  const [numQuestions, setNumQuestions] = useState(10)
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !subjectId) {
      alert("Please provide a title and select a subject.")
      return
    }

    setLoading(true)
    try {
      // 1. Create the quiz container first
      const quizRes = await fetch("/api/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subjectId,
          title: title.trim(),
          description: `${difficulty} difficulty quiz regarding ${topic || "general topics"}`,
        }),
      })
      if (!quizRes.ok) throw new Error("Failed to create quiz container")
      const quiz = await quizRes.json()

      // 2. Secretly generate/fetch the questions in the background
      const subjectName = subjects.find(s => s.id === subjectId)?.name || ""
      const genRes = await fetch("/api/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          subjectName: `${subjectName} - ${topic} (Difficulty: ${difficulty})`,
          count: numQuestions
        })
      })
      if (!genRes.ok) throw new Error("Failed to fetch questions from bank")
      const generatedQuestions = await genRes.json()

      // 3. Attach questions to the quiz in the database blindly
      for (const q of generatedQuestions) {
        await fetch("/api/quiz-questions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            quiz: quiz.id,
            question_text: q.question_text,
            options: q.options,
            correct_answer: q.correct_answer,
            explanation: q.explanation,
          }),
        })
      }

      setTitle("")
      setTopic("")
      setDifficulty("Medium")
      setNumQuestions(10)
      setOpen(false)
      router.refresh()
    } catch (err) {
      alert("Error generating secure quiz. Ensure settings are active.")
    } finally {
      setLoading(false)
    }
  }



  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Quiz
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Create New Quiz</DialogTitle>
            <DialogDescription>
              Create a self-assessment quiz to test your knowledge
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="quiz-title">Title</Label>
                <Input
                  id="quiz-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., DSA Basics"
                />
              </div>
              <div className="grid gap-2">
                <Label>Subject (optional)</Label>
                <Select value={subjectId} onValueChange={setSubjectId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((subject) => (
                      <SelectItem key={subject.id} value={subject.id}>
                        {subject.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
              <div className="grid gap-2">
                <Label htmlFor="quiz-topic">Subcategory/Topic (optional)</Label>
                <Input
                  id="quiz-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Inheritance, Object-Oriented Principles"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Difficulty Level</Label>
                  <Select value={difficulty} onValueChange={setDifficulty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select difficulty" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Easy">Easy</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Hard">Hard</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="num-questions">Number of Questions</Label>
                  <Input
                    id="num-questions"
                    type="number"
                    min={1}
                    max={50}
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(parseInt(e.target.value) || 10)}
                  />
                </div>
              </div>
            </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !title.trim() || !subjectId}>
              {loading ? "Generating Secure Quiz..." : "Auto-Generate Quiz"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
