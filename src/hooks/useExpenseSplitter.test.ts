import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useExpenseSplitter } from "./useExpenseSplitter";
import type { AppState } from "../types";

function makeEmptyState(): AppState {
  return {
    activeGroupId: null,
    people: {},
    groups: {},
    expenses: {},
    settlements: {},
  };
}

describe("useExpenseSplitter", () => {
  it("should start from provided initial state", () => {
    const initial = makeEmptyState();
    const { result } = renderHook(() => useExpenseSplitter(initial));
    expect(result.current.state.people).toEqual({});
    expect(result.current.state.activeGroupId).toBeNull();
  });

  it("should add a person", () => {
    const { result } = renderHook(() => useExpenseSplitter(makeEmptyState()));

    let newId = "";
    act(() => {
      newId = result.current.addPerson("John");
    });

    expect(newId).toBeTruthy();
    expect(result.current.state.people[newId]?.name).toBe("John");
  });

  it("should add a group and set activeGroupId if none is set", () => {
    const { result } = renderHook(() => useExpenseSplitter(makeEmptyState()));

    const p1 = act(() => result.current.addPerson("A"));
    const p2 = act(() => result.current.addPerson("B"));

    let groupId = "";
    act(() => {
      groupId = result.current.addGroup("Trip", "EUR", [
        Object.keys(result.current.state.people)[0]!,
        Object.keys(result.current.state.people)[1]!,
      ]);
    });

    expect(result.current.state.groups[groupId]?.name).toBe("Trip");
    expect(result.current.state.activeGroupId).toBe(groupId);
  });

  it("should add an expense to state", () => {
    const { result } = renderHook(() => useExpenseSplitter(makeEmptyState()));

    let personId = "";
    let groupId = "";
    act(() => {
      personId = result.current.addPerson("Payer");
    });
    act(() => {
      groupId = result.current.addGroup("Flat", "EUR", [personId]);
    });

    let expenseId = "";
    act(() => {
      expenseId = result.current.addExpense({
        groupId,
        title: "Rent",
        amountCents: 100000,
        paidByPersonId: personId,
        category: "utilities",
        splitMethod: "equal",
        participantIds: [personId],
        status: "confirmed",
      });
    });

    expect(result.current.state.expenses[expenseId]?.title).toBe("Rent");
    expect(result.current.state.expenses[expenseId]?.status).toBe("confirmed");
    expect(result.current.state.expenses[expenseId]?.shares).toHaveLength(1);
  });

  it("should update expense status", () => {
    const { result } = renderHook(() => useExpenseSplitter(makeEmptyState()));

    let personId = "";
    let groupId = "";
    let expenseId = "";
    act(() => {
      personId = result.current.addPerson("Payer");
      groupId = result.current.addGroup("Flat", "EUR", [personId]);
      expenseId = result.current.addExpense({
        groupId,
        title: "Coffee",
        amountCents: 450,
        paidByPersonId: personId,
        category: "food",
        splitMethod: "equal",
        participantIds: [personId],
      });
    });

    act(() => {
      result.current.updateExpenseStatus(expenseId, "settled");
    });

    expect(result.current.state.expenses[expenseId]?.status).toBe("settled");
  });

  it("edge case: deleting a missing expense should not change state shape", () => {
    const { result } = renderHook(() => useExpenseSplitter(makeEmptyState()));

    act(() => {
      result.current.deleteExpense("does-not-exist");
    });

    expect(Object.keys(result.current.state.expenses)).toHaveLength(0);
  });

  it("should add a settlement", () => {
    const { result } = renderHook(() => useExpenseSplitter(makeEmptyState()));

    let a = "";
    let b = "";
    let g = "";
    act(() => {
      a = result.current.addPerson("A");
      b = result.current.addPerson("B");
      g = result.current.addGroup("Trip", "EUR", [a, b]);
    });

    let settlementId = "";
    act(() => {
      settlementId = result.current.addSettlement({
        groupId: g,
        fromPersonId: a,
        toPersonId: b,
        amountCents: 1234,
        note: "Split fix",
      });
    });

    expect(result.current.state.settlements[settlementId]?.amountCents).toBe(1234);
  });
});
