export type TeamMemberStatus = 'active' | 'invited'

export type TeamMember = {
  id: string
  name: string
  role: string
  email: string
  status: TeamMemberStatus
}

export const teamMembers: TeamMember[] = [
  {
    id: 'usr_001',
    name: 'Alex Rivera',
    role: 'Owner',
    email: 'alex@example.com',
    status: 'active',
  },
  {
    id: 'usr_002',
    name: 'Sam Okafor',
    role: 'Accountant',
    email: 'sam@example.com',
    status: 'active',
  },
  {
    id: 'usr_003',
    name: 'Priya Nair',
    role: 'Sales manager',
    email: 'priya@example.com',
    status: 'active',
  },
  {
    id: 'usr_004',
    name: 'Jordan Lee',
    role: 'Administrator',
    email: 'jordan@example.com',
    status: 'invited',
  },
]
