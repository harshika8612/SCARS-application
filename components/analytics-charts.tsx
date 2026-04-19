"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"
import type { Concept, QuizAttempt } from "@/lib/types"

interface AnalyticsChartsProps {
  concepts: Concept[]
  attempts: QuizAttempt[]
}

export function AnalyticsCharts({ concepts, attempts }: AnalyticsChartsProps) {
  const conceptData = [
    { name: "Not Started", value: concepts.filter(c => c.status === "not_started").length, fill: "#94a3b8" },
    { name: "Learning", value: concepts.filter(c => c.status === "learning").length, fill: "#f59e0b" },
    { name: "Understood", value: concepts.filter(c => c.status === "understood").length, fill: "#3b82f6" },
    { name: "Mastered", value: concepts.filter(c => c.status === "mastered").length, fill: "#10b981" },
  ]

  const sortedAttempts = [...attempts].sort((a, b) => 
    new Date(a.completed_at).getTime() - new Date(b.completed_at).getTime()
  ).slice(-10)

  const performanceData = sortedAttempts.map((attempt, index) => ({
    name: `Quiz ${index + 1}`,
    score: Math.round((attempt.score / attempt.total_questions) * 100),
  }))

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Concept Progress</CardTitle>
        </CardHeader>
        <CardContent>
          {concepts.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-muted-foreground">
              Add concepts to see your progress
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={conceptData} layout="vertical">
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "var(--card)", 
                    border: "1px solid var(--border)",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quiz Performance Trend</CardTitle>
        </CardHeader>
        <CardContent>
          {attempts.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-muted-foreground">
              Take quizzes to see your performance trend
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={performanceData}>
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "var(--card)", 
                    border: "1px solid var(--border)",
                    borderRadius: "8px"
                  }} 
                  formatter={(value) => [`${value}%`, "Score"]}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: "#3b82f6", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
