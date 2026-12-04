import { QuotesTable } from '@/components/blocks/sales/quotes-table'
import { PageHeader } from '@/components/layout/page-header'
import { quotes } from '@/data/quotes'

export function QuotesTableDemo() {
  return (
    <>
      <PageHeader
        title="Quotes table"
        description="Quote list with validity dates and status. Sample data is passed by props from src/data."
      />
      <QuotesTable quotes={quotes} description="All sample quotes." />
    </>
  )
}
