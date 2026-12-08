import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { DemoNotice } from '@/features/auth/demo-notice'
import { AuthLink } from '@/features/auth/auth-link'
import { routes } from '@/lib/routes'

export function ResetPasswordPage() {
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    if (data.get('password') !== data.get('confirmPassword')) {
      setError('Passwords do not match.')
      return
    }

    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Password updated
          </h1>
          <p className="text-sm text-muted-foreground">
            Your new password is ready to use.
          </p>
        </div>
        <DemoNotice>
          Demo flow: the password is not saved. Connect your API to enable
          password reset.
        </DemoNotice>
        <Button asChild className="h-11 w-full">
          <Link to={routes.auth.login}>Back to sign in</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">
          Reset password
        </h1>
        <p className="text-sm text-muted-foreground">
          Choose a new password for your account.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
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
          <FieldLabel htmlFor="confirmPassword">Confirm password</FieldLabel>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'confirm-password-error' : undefined}
            className="h-11"
          />
          <FieldError id="confirm-password-error">{error}</FieldError>
        </Field>

        <Button type="submit" className="h-11 w-full">
          Update password
        </Button>
      </form>

      <p className="text-sm text-muted-foreground">
        <AuthLink to={routes.auth.login}>Back to sign in</AuthLink>
      </p>
    </div>
  )
}
