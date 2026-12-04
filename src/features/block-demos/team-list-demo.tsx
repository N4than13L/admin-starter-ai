import { TeamList } from '@/components/blocks/administration/team-list'
import { PageHeader } from '@/components/layout/page-header'
import { teamMembers } from '@/data/team'

export function TeamListDemo() {
  return (
    <>
      <PageHeader
        title="Team"
        description="Team list with initials, role, email and invitation status."
      />
      <section aria-label="Example team list">
        <TeamList
          members={teamMembers}
          description="Sample team passed by props from src/data."
          className="max-w-xl"
        />
      </section>
    </>
  )
}
