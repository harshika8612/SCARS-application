import { BookOpen, Brain, Trophy, Target } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface DashboardStatsProps {
  stats: {
    totalSubjects: number
    totalConcepts: number
    masteredConcepts: number
    quizzesTaken: number
    averageScore: number
  }
}

export function DashboardStats({ stats }: DashboardStatsProps) {
  const statItems = [
    {
      label: "Subjects",
      value: stats.totalSubjects,
      icon: BookOpen,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Concepts",
      value: stats.totalConcepts,
      icon: Brain,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Mastered",
      value: stats.masteredConcepts,
      icon: Trophy,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      label: "Avg. Score",
      value: `${stats.averageScore}%`,
      icon: Target,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statItems.map((item) => (
        <Card key={item.label}>
          <CardContent className="flex items-center gap-4 p-6">
            <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${item.bgColor}`}>
              <item.icon className={`h-6 w-6 ${item.color}`} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{item.label}</p>
              <p className="text-2xl font-bold text-foreground">{item.value}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
