export interface Balance {
  current: number;
  income: number;
  expenses: number;
}

export interface Pot {
  _id: string;
  name: string;
  target: number;
  total: number;
  theme: string;
}

export interface Transaction {
  _id: string;
  name: string;
  avatar: string;
  category: string;
  date: string;
  amount: number;
  recurring: boolean;
}

export interface Budget {
  _id: string;
  category: string;
  maximum: number;
  theme: string;
  spent: number;
}

export interface BillsGroup {
  count: number;
  total: number;
}

export interface BillsSummary {
  total: number;
  paid: BillsGroup;
  upcoming: BillsGroup;
  dueSoon: BillsGroup;
}

export interface Overview {
  balance: Balance;
  pots: { totalSaved: number; items: Pot[] };
  transactions: Transaction[];
  budgets: Budget[];
  recurringBills: BillsSummary;
}
