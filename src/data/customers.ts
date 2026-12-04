export type CustomerStatus = 'active' | 'inactive'

export type Customer = {
  id: string
  name: string
  email: string
  totalBilled: number
  openBalance: number
  status: CustomerStatus
}

export const customers: Customer[] = [
  {
    id: 'cus_001',
    name: 'Brightline Design',
    email: 'accounts@brightline.example',
    totalBilled: 28400,
    openBalance: 0,
    status: 'active',
  },
  {
    id: 'cus_002',
    name: 'Harbor & Co.',
    email: 'billing@harbor.example',
    totalBilled: 19650,
    openBalance: 2150,
    status: 'active',
  },
  {
    id: 'cus_003',
    name: 'Cedar Works',
    email: 'finance@cedarworks.example',
    totalBilled: 12100,
    openBalance: 980,
    status: 'active',
  },
  {
    id: 'cus_004',
    name: 'Northloop Studio',
    email: 'hello@northloop.example',
    totalBilled: 9800,
    openBalance: 0,
    status: 'inactive',
  },
  {
    id: 'cus_005',
    name: 'Fieldstone LLC',
    email: 'ap@fieldstone.example',
    totalBilled: 7450,
    openBalance: 3400,
    status: 'active',
  },
]
