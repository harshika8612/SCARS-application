"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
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
import type { ConceptStatus } from "@/lib/types"
import { STATUS_CONFIG } from "@/lib/types"

interface AddConceptDialogProps {
  subjectId: string
}

export function AddConceptDialog({ subjectId }: AddConceptDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState<ConceptStatus>("not_started")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  // Supabase client removed

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    setLoading(true)
    try {
      // AUTH BYPASSED: Original auth check commented out
      // const { data: { user } } = await supabase.auth.getUser()
      // if (!user) return

      // MongoDB API call
      const res = await fetch("/api/concepts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: subjectId,
          name: name.trim(),
          description: description.trim() || null,
          status,
        }),
      })
      if (!res.ok) {
        alert("Failed to add concept.")
        return
      }

      setName("")
      setDescription("")
      setStatus("not_started")
      setOpen(false)
      router.refresh()
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Concept
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Concept</DialogTitle>
            <DialogDescription>
              Add a concept to track your understanding
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="concept-name">Name</Label>
              <Input
                id="concept-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Binary Search Trees"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="concept-description">Description (optional)</Label>
              <Textarea
                id="concept-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description of the concept"
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label>Initial Status</Label>
              <Select value={status} onValueChange={(v) => setStatus(v as ConceptStatus)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STATUS_CONFIG).map(([value, config]) => (
                    <SelectItem key={value} value={value}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !name.trim()}>
              {loading ? "Adding..." : "Add Concept"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
