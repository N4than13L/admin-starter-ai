import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { DemoNotice } from '@/features/auth/demo-notice'
import { AuthLink } from '@/features/auth/auth-link'
import { routes } from '@/lib/routes'

export function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Check your inbox
          </h1>
          <p className="text-sm text-muted-foreground">
            If an account exists for that email, we would send a password reset
            link.
          </p>
        </div>
        <DemoNotice>
          Demo flow: no email is sent. Connect your API to enable password
          recovery.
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
          Forgot password
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and we will send you a reset link.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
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

        <Button type="submit" className="h-11 w-full">
          Send reset link
        </Button>
      </form>

      <p className="text-sm text-muted-foreground">
        Remembered it?{' '}
        <AuthLink to={routes.auth.login}>Back to sign in</AuthLink>
      </p>
    </div>
  )
}
