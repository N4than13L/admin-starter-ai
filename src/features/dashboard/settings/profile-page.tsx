import { useState } from 'react'
import type { FormEvent } from 'react'
import { LogOut } from 'lucide-react'
import { PageHeader } from '@/components/layout/page-header'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { currentUser } from '@/data/current-user'
import { useSignOut } from '@/hooks/use-sign-out'

export function ProfilePage() {
  const [saved, setSaved] = useState(false)
  const signOut = useSignOut()

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  return (
    <>
      <PageHeader
        title="Profile"
        description="Your personal details and how they appear in the workspace."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal details</CardTitle>
            <CardDescription>
              Update the name and contact email shown to your team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                  <Input
                    id="fullName"
                    name="fullName"
                    defaultValue={currentUser.name}
                    autoComplete="name"
                    required
                    className="h-11"
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="jobTitle">Job title</FieldLabel>
                  <Input
                    id="jobTitle"
                    name="jobTitle"
                    defaultValue={currentUser.role}
                    className="h-11"
                  />
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={currentUser.email}
                  autoComplete="email"
                  required
                  className="h-11"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="company">Company</FieldLabel>
                <Input
                  id="company"
                  name="company"
                  defaultValue={currentUser.company}
                  autoComplete="organization"
                  className="h-11"
                />
              </Field>

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" className="h-11">
                  Save changes
                </Button>
                {saved ? (
                  <p role="status" className="text-sm text-muted-foreground">
                    Demo only: connect your API to save profile changes.
                  </p>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Profile photo</CardTitle>
            <CardDescription>
              Shown in the header and team views.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Avatar size="lg">
              <AvatarFallback className="text-foreground">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <p className="text-sm text-muted-foreground">
              Uploads are not part of the demo.
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="max-w-2xl border-destructive/30">
        <CardHeader>
          <CardTitle>Sign out</CardTitle>
          <CardDescription>
            You are signed in as {currentUser.name}. Signing out returns to the
            sign-in page; this demo has no session to end.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" className="h-11" onClick={signOut}>
            <LogOut className="text-destructive" aria-hidden="true" />
            Sign out
          </Button>
        </CardContent>
      </Card>
    </>
  )
}
