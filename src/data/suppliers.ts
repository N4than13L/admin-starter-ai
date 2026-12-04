export type SupplierStatus = 'active' | 'inactive'

export type Supplier = {
  id: string
  name: string
  category: string
  totalSpent: number
  status: SupplierStatus
}

export const suppliers: Supplier[] = [
  {
    id: 'sup_001',
    name: 'Paper & Print Supply',
    category: 'Office supplies',
    totalSpent: 4820,
    status: 'active',
  },
  {
    id: 'sup_002',
    name: 'Metro Facilities',
    category: 'Facilities',
    totalSpent: 38400,
    status: 'active',
  },
  {
    id: 'sup_003',
    name: 'Clearview Accounting',
    category: 'Professional services',
    totalSpent: 9600,
    status: 'active',
  },
  {
    id: 'sup_004',
    name: 'Ridgeway Utilities',
    category: 'Utilities',
    totalSpent: 6270,
    status: 'active',
  },
  {
    id: 'sup_005',
    name: 'Old Town Couriers',
    category: 'Logistics',
    totalSpent: 1150,
    status: 'inactive',
  },
]
