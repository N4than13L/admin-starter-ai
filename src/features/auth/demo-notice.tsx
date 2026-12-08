import type { ReactNode } from 'react'

type DemoNoticeProps = {
  children: ReactNode
}

export function DemoNotice({ children }: DemoNoticeProps) {
  return (
    <p
      role="status"
      className="rounded-lg border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground"
    >
      {children}
    </p>
  )
}
