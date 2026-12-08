import { ChevronDown, LogOut, Settings, UserRound } from 'lucide-react'
import { Link, useNavigate } from 'react-router'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { currentUser } from '@/data/current-user'
import { routes } from '@/lib/routes'

/**
 * Account menu for the demo user. Sign out only leaves the dashboard: there is
 * no session or route guard to clear until you connect your own API.
 */
export function UserMenu() {
  const navigate = useNavigate()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-11 gap-2 px-2 sm:pr-3">
          <span className="sr-only">
            Account menu for {currentUser.name}, {currentUser.role}
          </span>
          <span aria-hidden="true" className="flex items-center gap-2">
            <Avatar size="sm">
              <AvatarFallback className="text-foreground">
                {currentUser.initials}
              </AvatarFallback>
            </Avatar>
            <span className="hidden min-w-0 text-left text-sm leading-tight sm:grid">
              <span className="truncate font-medium">{currentUser.name}</span>
              <span className="truncate text-xs text-foreground/70">
                {currentUser.role}
              </span>
            </span>
            <ChevronDown className="hidden size-4 text-muted-foreground sm:block" />
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel className="px-1.5 py-2">
          <span className="block truncate text-sm font-medium text-foreground">
            {currentUser.name}
          </span>
          <span className="block truncate font-normal">
            {currentUser.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem asChild>
            <Link to={routes.settings.profile}>
              <UserRound aria-hidden="true" />
              <span>Profile</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link to={routes.settings.root}>
              <Settings aria-hidden="true" />
              <span>Settings</span>
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onSelect={() =>
            navigate(routes.auth.login, { state: { signedOut: true } })
          }
        >
          <LogOut aria-hidden="true" />
          <span>Sign out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
