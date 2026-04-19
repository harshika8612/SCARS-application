export const dynamic = 'force-dynamic'

import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ConceptsList } from "@/components/concepts-list"
import { AddConceptDialog } from "@/components/add-concept-dialog"
import { DeleteSubjectButton } from "@/components/delete-subject-button"
import { getSubjectById } from "@/lib/data"

export default async function SubjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const subject = await getSubjectById(id)

  if (!subject) {
    notFound()
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <Link href="/subjects">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Subjects
          </Button>
        </Link>
      </div>

      <div className="mb-8 flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div 
            className="flex h-14 w-14 items-center justify-center rounded-xl"
            style={{ backgroundColor: `${subject.color}20` }}
          >
            <div 
              className="h-6 w-6 rounded-full"
              style={{ backgroundColor: subject.color }}
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">{subject.name}</h1>
            {subject.description && (
              <p className="text-muted-foreground">{subject.description}</p>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <AddConceptDialog subjectId={subject.id} />
          <DeleteSubjectButton subjectId={subject.id} subjectName={subject.name} />
        </div>
      </div>

      <ConceptsList concepts={subject.concepts || []} subjectColor={subject.color} />
    </div>
  )
}
