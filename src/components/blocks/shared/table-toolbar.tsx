// Dependencies:
// - @/components/ui/button
// - @/components/ui/dropdown-menu
// - @/components/ui/input
// - @/components/ui/label
// - @/lib/utils
// - lucide-react

import { useId } from 'react'
import { ChevronDown, Download, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'

export type TableToolbarStatusOption = {
  value: string
  label: string
}

export type TableToolbarProps = {
  /** Current search term. The page owns the filtering logic. */
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  /** Current status value, including the "all" option. */
  statusValue: string
  onStatusChange: (value: string) => void
  statusOptions: TableToolbarStatusOption[]
  statusLabel?: string
  /** Plural noun used in the result count, for example "invoices". */
  itemLabel: string
  filteredCount: number
  totalCount: number
  onExportFiltered: () => void
  onExportAll: () => void
  className?: string
}

/**
 * Search, status filter and CSV export controls for a data table. The block is
 * fully controlled: pass the active values and the export handlers from the
 * page that owns the rows.
 */
export function TableToolbar({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search',
  statusValue,
  onStatusChange,
  statusOptions,
  statusLabel = 'Filter by status',
  itemLabel,
  filteredCount,
  totalCount,
  onExportFiltered,
  onExportAll,
  className,
}: TableToolbarProps) {
  const searchId = useId()
  const statusId = useId()

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1 sm:max-w-xs">
          <Label htmlFor={searchId} className="sr-only">
            Search {itemLabel}
          </Label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id={searchId}
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-11 pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1 sm:flex-none">
            <Label htmlFor={statusId} className="sr-only">
              {statusLabel}
            </Label>
            <select
              id={statusId}
              value={statusValue}
              onChange={(event) => onStatusChange(event.target.value)}
              className="h-11 w-full appearance-none rounded-lg border border-input bg-transparent pr-9 pl-3 text-sm text-foreground transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-44 dark:bg-input/30"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="h-11 shrink-0"
                disabled={totalCount === 0}
              >
                <Download aria-hidden="true" />
                Export CSV
                <ChevronDown className="opacity-60" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuLabel>Export CSV</DropdownMenuLabel>
              <DropdownMenuItem
                disabled={filteredCount === 0}
                onSelect={onExportFiltered}
              >
                Filtered rows ({filteredCount})
              </DropdownMenuItem>
              <DropdownMenuItem disabled={totalCount === 0} onSelect={onExportAll}>
                All rows ({totalCount})
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <p
        role="status"
        className="text-sm text-muted-foreground"
      >
        Showing {filteredCount} of {totalCount} {itemLabel}
      </p>
    </div>
  )
}
