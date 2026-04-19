import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { SubjectWithConcepts } from "@/lib/types"

interface SubjectProgressProps {
  subjects: SubjectWithConcepts[]
}

export function SubjectProgress({ subjects }: SubjectProgressProps) {
  if (subjects.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Subject Progress</CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center text-muted-foreground">
          Add subjects to track your progress
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Subject Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {subjects.map((subject) => {
          const total = subject.concepts?.length || 0
          const mastered = subject.concepts?.filter(c => c.status === "mastered").length || 0
          const understood = subject.concepts?.filter(c => c.status === "understood").length || 0
          const progress = total > 0 
            ? Math.round(((mastered + understood * 0.7) / total) * 100)
            : 0

          return (
            <div key={subject.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: subject.color }}
                  />
                  <span className="font-medium text-foreground">{subject.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  {progress}% ({mastered}/{total} mastered)
                </span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
