import { Bell, ShieldCheck, UserRound } from 'lucide-react'
import { Link } from 'react-router'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { routes } from '@/lib/routes'

const sections = [
  {
    title: 'Profile',
    description:
      'Update your name, job title and the contact details shown to your team.',
    href: routes.settings.profile,
    icon: UserRound,
    action: 'Open profile',
  },
  {
    title: 'Security',
    description:
      'Change your password, review two-factor status and see active sessions.',
    href: routes.settings.security,
    icon: ShieldCheck,
    action: 'Open security',
  },
  {
    title: 'Notifications',
    description:
      'Choose which invoice, payment and product emails you want to receive.',
    href: routes.settings.notifications,
    icon: Bell,
    action: 'Open notifications',
  },
]

export function SettingsPage() {
  return (
    <>
      <PageHeader
        title="Settings"
        description="Manage your account and workspace preferences."
      />

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {sections.map(({ title, description, href, icon: Icon, action }) => (
          <Card key={href} className="flex flex-col">
            <CardHeader>
              <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto">
              <Button variant="outline" asChild className="h-11">
                <Link to={href}>{action}</Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        Demo only: changes are not saved. Connect your authentication API to
        persist account settings.
      </p>
    </>
  )
}
