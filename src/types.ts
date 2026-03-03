/**
 * Core domain types for the Expense Splitter.
 * Keep it small but strict: these types are the contract for the whole app.
 */

export type CurrencyCode = "EUR" | "USD" | "GBP";

export type ExpenseCategory =
  | "food"
  | "transport"
  | "lodging"
  | "utilities"
  | "entertainment"
  | "other";

export type ExpenseStatus = "draft" | "confirmed" | "settled";

export type SplitMethod = "equal" | "shares";

/** A person who can participate in groups and expenses. */
export interface Person {
  id: string;
  name: string;
}

/** A group (trip/flatmates/project) that expenses belong to. */
export interface Group {
  id: string;
  name: string;
  memberIds: string[];
  currency: CurrencyCode;
}

/** How an expense is split between participants. */
export interface ExpenseShare {
  personId: string;
  /** Percent expressed as 0..1, e.g. 0.25 is 25%. */
  fraction: number;
  /** Optional for 'shares' split method. */
  shares?: number;
}

/** A single expense recorded in a group. */
export interface Expense {
  id: string;
  groupId: string;
  title: string;
  amountCents: number;
  paidByPersonId: string;
  category: ExpenseCategory;
  status: ExpenseStatus;
  splitMethod: SplitMethod;
  shares: ExpenseShare[];
  createdAtIso: string;
}

/** A settlement payment between two people inside a group. */
export interface Settlement {
  id: string;
  groupId: string;
  fromPersonId: string;
  toPersonId: string;
  amountCents: number;
  createdAtIso: string;
  note?: string;
}

/** App-level state (managed by the custom hook in Project 3). */
export interface AppState {
  activeGroupId: string | null;
  people: Record<string, Person>;
  groups: Record<string, Group>;
  expenses: Record<string, Expense>;
  settlements: Record<string, Settlement>;
}
