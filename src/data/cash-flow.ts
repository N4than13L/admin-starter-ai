export type CashFlowSummary = {
  period: string
  openingBalance: number
  inflows: number
  outflows: number
}

export const cashFlowSummary: CashFlowSummary = {
  period: 'December 2026',
  openingBalance: 76430,
  inflows: 12840,
  outflows: 9820,
}
