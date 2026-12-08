import { useState } from 'react'
import {
  Bell,
  CheckCheck,
  FileText,
  Receipt,
  Settings2,
  Wallet,
} from 'lucide-react'
import { Link } from 'react-router'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { notifications as initialNotifications } from '@/data/notifications'
import type { NotificationKind } from '@/data/notifications'
import { formatDate } from '@/lib/format'
import { routes } from '@/lib/routes'

const kindIcons: Record<NotificationKind, typeof Bell> = {
  invoice: Receipt,
  payment: Wallet,
  quote: FileText,
  system: Settings2,
}

/**
 * Header notifications panel. Reads the demo records in
 * `src/data/notifications.ts`; read state is local to the session.
 */
export function NotificationsMenu() {
  const [open, setOpen] = useState(false)
  const [notifications, setNotifications] = useState(initialNotifications)
  const unread = notifications.filter((notification) => !notification.read).length

  function markAllAsRead() {
    setNotifications((current) =>
      current.map((notification) => ({ ...notification, read: true })),
    )
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative h-11 w-11"
          aria-label={
            unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'
          }
        >
          <Bell className="size-4" aria-hidden="true" />
          {unread > 0 ? (
            <span
              aria-hidden="true"
              className="absolute top-0.5 right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-xs leading-none font-semibold text-primary-foreground"
            >
              {unread}
            </span>
          ) : null}
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="gap-0 p-0 sm:max-w-sm">
        <SheetHeader className="border-b p-4 pr-12">
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>
            {unread > 0 ? `${unread} unread` : 'All caught up.'}
          </SheetDescription>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <ul aria-label="Notifications" className="divide-y">
            {notifications.map((notification) => {
              const Icon = kindIcons[notification.kind]

              return (
                <li key={notification.id} className="flex gap-3 p-4">
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{notification.title}</p>
                      {notification.read ? null : (
                        <>
                          <span
                            className="size-2 shrink-0 rounded-full bg-primary"
                            aria-hidden="true"
                          />
                          <span className="sr-only">Unread</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {notification.description}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(notification.date)}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <SheetFooter className="border-t">
          <Button
            variant="outline"
            className="h-11"
            onClick={markAllAsRead}
            disabled={unread === 0}
          >
            <CheckCheck aria-hidden="true" />
            Mark all as read
          </Button>
          <Button variant="ghost" className="h-11" asChild>
            <Link
              to={routes.settings.notifications}
              onClick={() => setOpen(false)}
            >
              Notification settings
            </Link>
          </Button>
          <p className="text-xs text-muted-foreground">
            Demo data: connect your API to load real notifications.
          </p>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
