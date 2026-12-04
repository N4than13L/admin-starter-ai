import { ProfitLossSummary } from '@/components/blocks/accounting/profit-loss-summary'
import { PageHeader } from '@/components/layout/page-header'
import { profitLossStatement } from '@/data/profit-loss'

export function ProfitLossSummaryDemo() {
  return (
    <>
      <PageHeader
        title="Profit and loss"
        description="Statement block with income, expenses and net profit calculated from props."
      />
      <section aria-label="Example profit and loss statement">
        <ProfitLossSummary
          income={profitLossStatement.income}
          expenses={profitLossStatement.expenses}
          description="Sample statement passed by props from src/data."
          className="max-w-xl"
        />
      </section>
    </>
  )
}
