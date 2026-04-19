export const dynamic = 'force-dynamic'

import { SubjectsList } from "@/components/subjects-list"
import { AddSubjectDialog } from "@/components/add-subject-dialog"
import { getSubjectsWithConcepts } from "@/lib/data"

export default async function SubjectsPage() {
  const subjects = await getSubjectsWithConcepts()

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Subjects</h1>
          <p className="text-muted-foreground">Manage your subjects and track concepts</p>
        </div>
        <AddSubjectDialog />
      </div>

      <SubjectsList subjects={subjects || []} />
    </div>
  )
}
