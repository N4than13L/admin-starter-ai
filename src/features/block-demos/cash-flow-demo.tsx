import { CashFlow } from '@/components/blocks/dashboard/cash-flow'
import { PageHeader } from '@/components/layout/page-header'
import { cashFlowSummary } from '@/data/cash-flow'

export function CashFlowDemo() {
  return (
    <>
      <PageHeader
        title="Cash flow"
        description="Summary of money in, money out, net flow and closing balance, calculated from props."
      />
      <section aria-label="Example cash flow">
        <CashFlow
          {...cashFlowSummary}
          description="Sample summary passed by props from src/data."
          className="max-w-md"
        />
      </section>
    </>
  )
}
