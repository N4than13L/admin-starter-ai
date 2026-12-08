import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'
import { TeamList } from '@/components/blocks/administration/team-list'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import { teamMembers } from '@/data/team'
import { routes } from '@/lib/routes'

export function TeamPage() {
  return (
    <>
      <PageHeader
        title="Team"
        description="Team roles, access status and pending invitations."
      >
        <Button variant="outline" size="sm" asChild>
          <Link to={routes.administration.root}>
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to administration
          </Link>
        </Button>
      </PageHeader>

      <section aria-label="Team">
        <TeamList
          members={teamMembers}
          description="Sample team members from src/data."
        />
      </section>
    </>
  )
}
