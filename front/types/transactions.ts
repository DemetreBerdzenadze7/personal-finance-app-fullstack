import type { Transaction } from "./overview";

export interface TransactionsResponse {
  transactions: Transaction[];
  totalPages: number;
}
