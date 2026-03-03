import React, { createContext, useContext, type ReactNode } from "react";
import type { AppState } from "../types";
import { useExpenseSplitter, type UseExpenseSplitterReturn } from "./useExpenseSplitter";
import { sampleState } from "../sampleData";

const ExpenseSplitterContext = createContext<UseExpenseSplitterReturn | null>(null);

export function ExpenseSplitterProvider(props: { children: ReactNode; initialState?: AppState }) {
  const value = useExpenseSplitter(props.initialState ?? sampleState);
  return <ExpenseSplitterContext.Provider value={value}>{props.children}</ExpenseSplitterContext.Provider>;
}

export function useExpenseSplitterApp(): UseExpenseSplitterReturn {
  const ctx = useContext(ExpenseSplitterContext);
  if (!ctx) {
    throw new Error("useExpenseSplitterApp must be used within <ExpenseSplitterProvider />");
  }
  return ctx;
}
