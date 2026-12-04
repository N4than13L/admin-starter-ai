// Dependencies:
// - @/components/ui/badge
// - @/components/ui/card

import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export type TeamMemberStatus = 'active' | 'invited'

export type TeamMemberItem = {
  id: string
  name: string
  role: string
  email: string
  status: TeamMemberStatus
}

export type TeamListProps = {
  members: TeamMemberItem[]
  title?: string
  description?: string
  emptyMessage?: string
  className?: string
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

function StatusBadge({ status }: { status: TeamMemberStatus }) {
  return (
    <Badge variant={status === 'active' ? 'secondary' : 'outline'}>
      {status === 'active' ? 'Active' : 'Invited'}
    </Badge>
  )
}

export function TeamList({
  members,
  title = 'Team',
  description,
  emptyMessage = 'No team members yet.',
  className,
}: TeamListProps) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        {members.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            {emptyMessage}
          </p>
        ) : (
          <ul className="divide-y">
            {members.map((member) => (
              <li
                key={member.id}
                className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium"
                >
                  {getInitials(member.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{member.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {member.role} · {member.email}
                  </p>
                </div>
                <StatusBadge status={member.status} />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
