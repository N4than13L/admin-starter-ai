import { ChartOfAccounts } from '@/components/blocks/accounting/chart-of-accounts'
import { PageHeader } from '@/components/layout/page-header'
import { accounts } from '@/data/accounts'

export function ChartOfAccountsDemo() {
  return (
    <>
      <PageHeader
        title="Chart of accounts"
        description="Account table with type badges and balances, and a stacked list on small screens."
      />
      <section aria-label="Example chart of accounts">
        <ChartOfAccounts
          accounts={accounts}
          description="Sample accounts passed by props from src/data."
        />
      </section>
    </>
  )
}
