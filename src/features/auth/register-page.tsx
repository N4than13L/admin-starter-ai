import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { AuthLink } from '@/features/auth/auth-link'
import { DemoNotice } from '@/features/auth/demo-notice'
import { routes } from '@/lib/routes'

export function RegisterPage() {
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
            Account created
          </h1>
          <p className="text-sm text-muted-foreground">
            This is a demo. Connect your authentication API to create real
            accounts and send a verification email.
          </p>
        </div>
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
          Create an account
        </h1>
        <p className="text-sm text-muted-foreground">
          Set up your workspace in a minute.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Field>
          <FieldLabel htmlFor="name">Full name</FieldLabel>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            required
            className="h-11"
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="company">Company</FieldLabel>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            className="h-11"
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="email">Work email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            className="h-11"
          />
        </Field>

        <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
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

        <Field orientation="horizontal">
          <Checkbox id="terms" name="terms" required />
          <FieldLabel htmlFor="terms" className="font-normal">
            I agree to the demo terms of service.
          </FieldLabel>
        </Field>

        <Button type="submit" className="h-11 w-full">
          Create account
        </Button>
      </form>

      <DemoNotice>
        Demo form: no account is stored. Connect your API to enable registration.
      </DemoNotice>

      <p className="text-sm text-muted-foreground">
        Already have an account?{' '}
        <AuthLink to={routes.auth.login}>Sign in</AuthLink>
      </p>
    </div>
  )
}
