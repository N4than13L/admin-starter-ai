import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function SecurityPage() {
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    if (data.get('password') !== data.get('confirmPassword')) {
      setError('Passwords do not match.')
      setSaved(false)
      return
    }

    setError('')
    setSaved(true)
  }

  return (
    <>
      <PageHeader
        title="Security"
        description="Manage your password and the ways you sign in."
      />

      <div className="grid gap-6">
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Change password</CardTitle>
            <CardDescription>
              Use at least eight characters. The demo does not store passwords.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <Field>
                <FieldLabel htmlFor="currentPassword">
                  Current password
                </FieldLabel>
                <Input
                  id="currentPassword"
                  name="currentPassword"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="h-11"
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="password">New password</FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  className="h-11"
                />
              </Field>

              <Field data-invalid={error ? true : undefined}>
                <FieldLabel htmlFor="confirmPassword">
                  Confirm new password
                </FieldLabel>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={
                    error ? 'security-password-error' : undefined
                  }
                  className="h-11"
                />
                <FieldError id="security-password-error">{error}</FieldError>
              </Field>

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" className="h-11">
                  Update password
                </Button>
                {saved ? (
                  <p role="status" className="text-sm text-muted-foreground">
                    Demo only: connect your API to update the password.
                  </p>
                ) : null}
              </div>
            </form>
          </CardContent>
        </Card>

        <Card className="max-w-2xl">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1.5">
                <CardTitle>Two-factor authentication</CardTitle>
                <CardDescription>
                  Add a second step when signing in.
                </CardDescription>
              </div>
              <Badge variant="secondary">Not enabled</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Demo only: connect your authentication provider to enable
              two-factor authentication.
            </p>
          </CardContent>
        </Card>

        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle>Active sessions</CardTitle>
            <CardDescription>
              Devices currently signed in to your account.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="divide-y" aria-label="Active sessions">
              <li className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0">
                <div>
                  <p className="text-sm font-medium">Chrome on Windows</p>
                  <p className="text-xs text-muted-foreground">
                    Current session · Madrid, Spain
                  </p>
                </div>
                <Badge variant="outline">Current</Badge>
              </li>
              <li className="flex flex-wrap items-center justify-between gap-2 py-3 last:pb-0">
                <div>
                  <p className="text-sm font-medium">Safari on iPhone</p>
                  <p className="text-xs text-muted-foreground">
                    Last active 2 days ago · Madrid, Spain
                  </p>
                </div>
                <Badge variant="outline">Mobile</Badge>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
