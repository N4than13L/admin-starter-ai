export type ProfitLossEntry = {
  id: string
  label: string
  amount: number
}

export type ProfitLossStatement = {
  income: ProfitLossEntry[]
  expenses: ProfitLossEntry[]
}

export const profitLossStatement: ProfitLossStatement = {
  income: [{ id: 'sales', label: 'Sales revenue', amount: 128400 }],
  expenses: [
    { id: 'payroll', label: 'Payroll', amount: 45200 },
    { id: 'facilities', label: 'Facilities', amount: 12600 },
    { id: 'software', label: 'Software', amount: 3480 },
    { id: 'supplies', label: 'Office supplies', amount: 2970 },
    { id: 'other', label: 'Other expenses', amount: 10000 },
  ],
}
