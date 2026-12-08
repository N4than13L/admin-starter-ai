import { useState } from 'react'
import type { FormEvent } from 'react'
import { PageHeader } from '@/components/layout/page-header'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'

type PreferenceKey =
  | 'invoicePaid'
  | 'quoteAccepted'
  | 'paymentReminder'
  | 'weeklySummary'
  | 'productUpdates'

type Preference = {
  key: PreferenceKey
  title: string
  description: string
}

const preferences: Preference[] = [
  {
    key: 'invoicePaid',
    title: 'Invoice paid',
    description: 'Get an email when a customer pays an invoice.',
  },
  {
    key: 'quoteAccepted',
    title: 'Quote accepted',
    description: 'Know as soon as a customer accepts a quote.',
  },
  {
    key: 'paymentReminder',
    title: 'Payment reminders',
    description: 'Receive a summary of invoices that are due soon.',
  },
  {
    key: 'weeklySummary',
    title: 'Weekly summary',
    description: 'A Monday digest with sales and expenses.',
  },
  {
    key: 'productUpdates',
    title: 'Product updates',
    description: 'Occasional news about the starter template.',
  },
]

const initialPreferences: Record<PreferenceKey, boolean> = {
  invoicePaid: true,
  quoteAccepted: true,
  paymentReminder: true,
  weeklySummary: false,
  productUpdates: false,
}

export function NotificationsPage() {
  const [values, setValues] =
    useState<Record<PreferenceKey, boolean>>(initialPreferences)
  const [saved, setSaved] = useState(false)

  function handleChange(key: PreferenceKey, checked: boolean) {
    setValues((current) => ({ ...current, [key]: checked }))
    setSaved(false)
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSaved(true)
  }

  return (
    <>
      <PageHeader
        title="Notifications"
        description="Choose which updates you want to receive by email."
      />

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Email notifications</CardTitle>
          <CardDescription>
            These preferences are local to the demo and are not saved.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-5">
              {preferences.map((preference) => (
                <Field key={preference.key} orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor={`notify-${preference.key}`}>
                      {preference.title}
                    </FieldLabel>
                    <FieldDescription>
                      {preference.description}
                    </FieldDescription>
                  </FieldContent>
                  <Switch
                    id={`notify-${preference.key}`}
                    checked={values[preference.key]}
                    onCheckedChange={(checked) =>
                      handleChange(preference.key, checked)
                    }
                  />
                </Field>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button type="submit" className="h-11">
                Save preferences
              </Button>
              {saved ? (
                <p role="status" className="text-sm text-muted-foreground">
                  Demo only: connect your API to store these preferences.
                </p>
              ) : null}
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  )
}
