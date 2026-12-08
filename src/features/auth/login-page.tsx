import { useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation } from 'react-router'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { AuthLink } from '@/features/auth/auth-link'
import { DemoNotice } from '@/features/auth/demo-notice'
import { routes } from '@/lib/routes'

export function LoginPage() {
  const [showDemo, setShowDemo] = useState(false)
  const location = useLocation()
  const signedOut =
    (location.state as { signedOut?: boolean } | null)?.signedOut ?? false

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setShowDemo(true)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back. Sign in to open the dashboard.
        </p>
      </div>

      {signedOut ? (
        <DemoNotice>
          You have been signed out. This demo has no session or route guard;
          connect your authentication API to require sign-in.
        </DemoNotice>
      ) : null}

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

        <Field>
          <div className="flex items-center justify-between gap-3">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <AuthLink
              to={routes.auth.forgotPassword}
              className="text-sm font-normal"
            >
              Forgot password?
            </AuthLink>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            minLength={8}
            className="h-11"
          />
        </Field>

        <Field orientation="horizontal">
          <Checkbox id="remember" name="remember" defaultChecked />
          <FieldLabel htmlFor="remember" className="font-normal">
            Remember me
          </FieldLabel>
        </Field>

        <Button type="submit" className="h-11 w-full">
          Sign in
        </Button>
      </form>

      {showDemo ? (
        <DemoNotice>
          Demo form: connect your authentication API to enable sign-in.
        </DemoNotice>
      ) : null}

      <p className="text-sm text-muted-foreground">
        New here?{' '}
        <AuthLink to={routes.auth.register}>Create an account</AuthLink>
      </p>
    </div>
  )
}
