"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"

interface ReadinessOverviewProps {
  conceptsByStatus: {
    not_started: number
    learning: number
    understood: number
    mastered: number
  }
  totalConcepts: number
}

const COLORS = {
  not_started: "#94a3b8",
  learning: "#f59e0b",
  understood: "#3b82f6",
  mastered: "#10b981",
}

const LABELS = {
  not_started: "Not Started",
  learning: "Learning",
  understood: "Understood",
  mastered: "Mastered",
}

export function ReadinessOverview({ conceptsByStatus, totalConcepts }: ReadinessOverviewProps) {
  const data = Object.entries(conceptsByStatus).map(([key, value]) => ({
    name: LABELS[key as keyof typeof LABELS],
    value,
    color: COLORS[key as keyof typeof COLORS],
  }))

  const readinessScore = totalConcepts > 0
    ? Math.round(
        ((conceptsByStatus.understood * 0.7 + conceptsByStatus.mastered * 1) /
          totalConcepts) *
          100
      )
    : 0

  if (totalConcepts === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Readiness Overview</CardTitle>
        </CardHeader>
        <CardContent className="flex h-64 items-center justify-center text-muted-foreground">
          Add subjects and concepts to see your readiness score
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Readiness Overview
          <span className="text-2xl font-bold text-primary">{readinessScore}%</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "var(--card)", 
                border: "1px solid var(--border)",
                borderRadius: "8px"
              }} 
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
