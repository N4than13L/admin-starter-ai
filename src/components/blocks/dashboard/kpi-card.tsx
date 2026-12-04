// Dependencies:
// - @/components/ui/card
// - @/lib/utils
// - lucide-react

import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export type KpiCardProps = {
  label: string
  value: string
  change?: string
  hint?: string
  trend?: 'up' | 'down'
  icon?: LucideIcon
  className?: string
}

export function KpiCard({
  label,
  value,
  change,
  hint,
  trend,
  icon: Icon,
  className,
}: KpiCardProps) {
  const TrendIcon = trend === 'down' ? ArrowDownRight : ArrowUpRight

  return (
    <Card className={cn('min-w-0', className)}>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
        {Icon ? (
          <CardAction>
            <div className="rounded-md bg-muted p-2 text-muted-foreground">
              <Icon className="size-4" aria-hidden="true" />
            </div>
          </CardAction>
        ) : null}
      </CardHeader>
      <CardContent className="space-y-1">
        <p className="text-2xl font-semibold tracking-tight tabular-nums">
          {value}
        </p>
        {change || hint ? (
          <p className="flex items-center gap-1 text-xs text-muted-foreground">
            {change ? (
              <>
                {trend ? (
                  <>
                    <TrendIcon className="size-3.5 shrink-0" aria-hidden="true" />
                    <span className="sr-only">
                      {trend === 'up' ? 'Up' : 'Down'}
                    </span>
                  </>
                ) : null}
                <span className="tabular-nums">{change}</span>
              </>
            ) : null}
            {hint ? <span>{hint}</span> : null}
          </p>
        ) : null}
      </CardContent>
    </Card>
  )
}
