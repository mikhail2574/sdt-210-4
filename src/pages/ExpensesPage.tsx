import { useMemo, useState } from "react";
import { useExpenseSplitterApp } from "../hooks/ExpenseSplitterContext";
import { formatMoney } from "../utils/money";
import type { ExpenseCategory, ExpenseStatus } from "../types";

const categoryOptions: ExpenseCategory[] = ["food", "transport", "lodging", "utilities", "entertainment", "other"];
const statusOptions: ExpenseStatus[] = ["draft", "confirmed", "settled"];

export default function ExpensesPage() {
  const { state, addExpense, updateExpenseStatus, deleteExpense } = useExpenseSplitterApp();

  const group = state.activeGroupId ? state.groups[state.activeGroupId] : null;
  const currency = group?.currency ?? "EUR";

  const expenses = useMemo(() => {
    const all = Object.values(state.expenses);
    return group ? all.filter((e) => e.groupId === group.id) : [];
  }, [state.expenses, group]);

  const [title, setTitle] = useState("New expense");
  const [amountCents, setAmountCents] = useState(500);
  const [category, setCategory] = useState<ExpenseCategory>("food");

  return (
    <div className="grid">
      <section className="card">
        <h1>Expenses</h1>
        <p className="muted">Minimal UI: add expenses to the active group, update status, delete.</p>
        <p>
          Active group: <strong>{group ? group.name : "None"}</strong>{" "}
          <span className="badge">{currency}</span>
        </p>

        {!group ? (
          <p className="muted">Create/select a group on the Groups page first.</p>
        ) : (
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
            <input
              type="number"
              value={amountCents}
              onChange={(e) => setAmountCents(Number(e.target.value))}
              min={0}
              step={50}
            />
            <select value={category} onChange={(e) => setCategory(e.target.value as ExpenseCategory)}>
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              onClick={() => {
                // If group has no members, allow adding expense with no participants for now.
                const payer = group.memberIds[0] ?? Object.keys(state.people)[0] ?? "p-unknown";
                addExpense({
                  groupId: group.id,
                  title: title.trim() || "Untitled",
                  amountCents,
                  paidByPersonId: payer,
                  category,
                  splitMethod: "equal",
                  participantIds: group.memberIds.length > 0 ? group.memberIds : [payer],
                  status: "confirmed",
                });
              }}
            >
              Add expense
            </button>
          </div>
        )}
      </section>

      <section className="card">
        <h2>In active group</h2>
        <div className="code">{expenses.length} expenses</div>
      </section>

      <div style={{ gridColumn: "1 / -1" }}>
        <div className="grid">
          {expenses.map((e) => (
            <div key={e.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div>
                  <strong>{e.title}</strong>
                  <div className="muted" style={{ fontSize: 12 }}>
                    {e.category} • status: {e.status}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <strong>{formatMoney(e.amountCents, currency)}</strong>
                </div>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 10 }}>
                <select
                  value={e.status}
                  onChange={(ev) => updateExpenseStatus(e.id, ev.target.value as ExpenseStatus)}
                >
                  {statusOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button onClick={() => deleteExpense(e.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
