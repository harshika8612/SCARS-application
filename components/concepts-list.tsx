"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Brain, Trash2 } from "lucide-react"
// Supabase import removed
import type { Concept, ConceptStatus } from "@/lib/types"
import { STATUS_CONFIG } from "@/lib/types"

interface ConceptsListProps {
  concepts: Concept[]
  subjectColor: string
}

export function ConceptsList({ concepts, subjectColor }: ConceptsListProps) {
  const router = useRouter()
  // Supabase client removed
  const [updatingId, setUpdatingId] = useState<string | null>(null)

  const handleStatusChange = async (conceptId: string, newStatus: ConceptStatus) => {
    setUpdatingId(conceptId)
    try {
      const res = await fetch(`/api/concepts/${conceptId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })
      if (!res.ok) {
        alert("Failed to update status.")
        return
      }
      router.refresh()
    } finally {
      setUpdatingId(null)
    }
  }

  const handleDelete = async (conceptId: string) => {
    if (!confirm("Are you sure you want to delete this concept?")) return
    const res = await fetch(`/api/concepts/${conceptId}`, {
      method: "DELETE"
    })
    if (!res.ok) {
      alert("Failed to delete concept.")
      return
    }
    router.refresh()
  }

  if (concepts.length === 0) {
    return (
      <Card>
        <CardContent className="flex h-48 flex-col items-center justify-center gap-4 text-center">
          <Brain className="h-12 w-12 text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">No concepts yet</p>
            <p className="text-sm text-muted-foreground">
              Add concepts to track your understanding
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {concepts.map((concept) => {
        const statusConfig = STATUS_CONFIG[concept.status]
        return (
          <Card key={concept.id} className="transition-all hover:shadow-sm">
            <CardContent className="flex items-center justify-between p-4">
              <div className="flex items-center gap-4">
                <div 
                  className="flex h-10 w-10 items-center justify-center rounded-lg"
                  style={{ backgroundColor: `${subjectColor}15` }}
                >
                  <Brain className="h-5 w-5" style={{ color: subjectColor }} />
                </div>
                <div>
                  <p className="font-medium text-foreground">{concept.name}</p>
                  {concept.description && (
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {concept.description}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Select
                  value={concept.status}
                  onValueChange={(value) => handleStatusChange(concept.id, value as ConceptStatus)}
                  disabled={updatingId === concept.id}
                >
                  <SelectTrigger className={`w-36 ${statusConfig.bgColor} ${statusConfig.color} border-0`}>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(STATUS_CONFIG).map(([status, config]) => (
                      <SelectItem key={status} value={status}>
                        {config.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => handleDelete(concept.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
