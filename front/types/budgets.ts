import type { Budget, Transaction } from "./overview";

export interface BudgetDetails extends Budget {
  latestTransactions: Transaction[];
}
