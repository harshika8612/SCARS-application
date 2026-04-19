"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BookOpen, ChevronRight } from "lucide-react"
import type { SubjectWithConcepts } from "@/lib/types"

interface SubjectsListProps {
  subjects: SubjectWithConcepts[]
}

export function SubjectsList({ subjects }: SubjectsListProps) {
  if (subjects.length === 0) {
    return (
      <Card>
        <CardContent className="flex h-64 flex-col items-center justify-center gap-4 text-center">
          <BookOpen className="h-12 w-12 text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">No subjects yet</p>
            <p className="text-sm text-muted-foreground">
              Add your first subject to start tracking concepts
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {subjects.map((subject) => {
        const totalConcepts = subject.concepts?.length || 0
        const masteredConcepts = subject.concepts?.filter(c => c.status === "mastered").length || 0
        const understoodConcepts = subject.concepts?.filter(c => c.status === "understood").length || 0
        const progress = totalConcepts > 0 
          ? Math.round(((masteredConcepts + understoodConcepts * 0.7) / totalConcepts) * 100)
          : 0

        return (
          <Link key={subject.id} href={`/subjects/${subject.id}`}>
            <Card className="cursor-pointer transition-all hover:shadow-md hover:border-primary/50">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{ backgroundColor: `${subject.color}20` }}
                    >
                      <BookOpen className="h-5 w-5" style={{ color: subject.color }} />
                    </div>
                    <CardTitle className="text-lg">{subject.name}</CardTitle>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent>
                {subject.description && (
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {subject.description}
                  </p>
                )}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{totalConcepts} concepts</span>
                    <span className="font-medium text-foreground">{progress}% ready</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
