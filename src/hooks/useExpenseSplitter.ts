import { useCallback, useMemo, useState } from "react";
import type {
  AppState,
  Expense,
  ExpenseCategory,
  ExpenseStatus,
  Group,
  Person,
  Settlement,
  SplitMethod,
} from "../types";
import { sampleState } from "../sampleData";

export type UseExpenseSplitterReturn = {
  state: AppState;

  // Operations (>= 5)
  addPerson: (name: string) => string;
  renamePerson: (personId: string, name: string) => void;

  addGroup: (name: string, currency: Group["currency"], memberIds: string[]) => string;
  setActiveGroup: (groupId: string | null) => void;

  addExpense: (input: {
    groupId: string;
    title: string;
    amountCents: number;
    paidByPersonId: string;
    category: ExpenseCategory;
    splitMethod: SplitMethod;
    participantIds: string[];
    status?: ExpenseStatus;
  }) => string;

  updateExpenseStatus: (expenseId: string, status: ExpenseStatus) => void;
  deleteExpense: (expenseId: string) => void;

  addSettlement: (input: {
    groupId: string;
    fromPersonId: string;
    toPersonId: string;
    amountCents: number;
    note?: string;
  }) => string;
};

function nowIso(): string {
  return new Date().toISOString();
}

function makeEqualShares(participantIds: string[]) {
  const count = participantIds.length;
  const fraction = count > 0 ? 1 / count : 0;
  return participantIds.map((personId) => ({ personId, fraction }));
}

export function useExpenseSplitter(initialState: AppState = sampleState): UseExpenseSplitterReturn {
  const [state, setState] = useState<AppState>(initialState);

  const addPerson = useCallback((name: string) => {
    const id = crypto.randomUUID();
    setState((prev) => ({
      ...prev,
      people: {
        ...prev.people,
        [id]: { id, name } satisfies Person,
      },
    }));
    return id;
  }, []);

  const renamePerson = useCallback((personId: string, name: string) => {
    setState((prev) => {
      const existing = prev.people[personId];
      if (!existing) return prev;
      return {
        ...prev,
        people: {
          ...prev.people,
          [personId]: { ...existing, name },
        },
      };
    });
  }, []);

  const addGroup = useCallback((name: string, currency: Group["currency"], memberIds: string[]) => {
    const id = crypto.randomUUID();
    setState((prev) => ({
      ...prev,
      groups: {
        ...prev.groups,
        [id]: { id, name, currency, memberIds } satisfies Group,
      },
      activeGroupId: prev.activeGroupId ?? id,
    }));
    return id;
  }, []);

  const setActiveGroup = useCallback((groupId: string | null) => {
    setState((prev) => ({ ...prev, activeGroupId: groupId }));
  }, []);

  const addExpense = useCallback((input: {
    groupId: string;
    title: string;
    amountCents: number;
    paidByPersonId: string;
    category: ExpenseCategory;
    splitMethod: SplitMethod;
    participantIds: string[];
    status?: ExpenseStatus;
  }) => {
    const id = crypto.randomUUID();
    const shares = makeEqualShares(input.participantIds);

    const expense: Expense = {
      id,
      groupId: input.groupId,
      title: input.title,
      amountCents: input.amountCents,
      paidByPersonId: input.paidByPersonId,
      category: input.category,
      status: input.status ?? "draft",
      splitMethod: input.splitMethod,
      shares,
      createdAtIso: nowIso(),
    };

    setState((prev) => ({
      ...prev,
      expenses: {
        ...prev.expenses,
        [id]: expense,
      },
    }));

    return id;
  }, []);

  const updateExpenseStatus = useCallback((expenseId: string, status: ExpenseStatus) => {
    setState((prev) => {
      const existing = prev.expenses[expenseId];
      if (!existing) return prev;
      return {
        ...prev,
        expenses: {
          ...prev.expenses,
          [expenseId]: { ...existing, status },
        },
      };
    });
  }, []);

  const deleteExpense = useCallback((expenseId: string) => {
    setState((prev) => {
      if (!prev.expenses[expenseId]) return prev;
      const { [expenseId]: _removed, ...rest } = prev.expenses;
      return { ...prev, expenses: rest };
    });
  }, []);

  const addSettlement = useCallback((input: {
    groupId: string;
    fromPersonId: string;
    toPersonId: string;
    amountCents: number;
    note?: string;
  }) => {
    const id = crypto.randomUUID();
    const settlement: Settlement = {
      id,
      groupId: input.groupId,
      fromPersonId: input.fromPersonId,
      toPersonId: input.toPersonId,
      amountCents: input.amountCents,
      createdAtIso: nowIso(),
      note: input.note,
    };

    setState((prev) => ({
      ...prev,
      settlements: {
        ...prev.settlements,
        [id]: settlement,
      },
    }));

    return id;
  }, []);

  // keep stable reference
  return useMemo(
    () => ({
      state,
      addPerson,
      renamePerson,
      addGroup,
      setActiveGroup,
      addExpense,
      updateExpenseStatus,
      deleteExpense,
      addSettlement,
    }),
    [
      state,
      addPerson,
      renamePerson,
      addGroup,
      setActiveGroup,
      addExpense,
      updateExpenseStatus,
      deleteExpense,
      addSettlement,
    ]
  );
}
