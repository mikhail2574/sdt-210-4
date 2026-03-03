import { Link } from "react-router-dom";
import { useExpenseSplitterApp } from "../hooks/ExpenseSplitterContext";

export default function HomePage() {
  const { state } = useExpenseSplitterApp();
  const groupCount = Object.keys(state.groups).length;
  const expenseCount = Object.keys(state.expenses).length;

  return (
    <div className="grid">
      <section className="card">
        <h1>Welcome</h1>
        <p className="muted">
          This app tracks shared expenses and later will compute balances. Project 3 adds a
          <strong> custom hook + tests</strong>.
        </p>
        <p>
          <span className="badge">Groups: {groupCount}</span>{" "}
          <span className="badge">Expenses: {expenseCount}</span>
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="badge" to="/groups">
            Manage groups
          </Link>
          <Link className="badge" to="/expenses">
            Manage expenses
          </Link>
        </div>
      </section>

      <section className="card">
        <h2>What’s implemented</h2>
        <ul>
          <li>Central state managed by <span className="code">useExpenseSplitter</span></li>
          <li>Immutable operations (add/update/delete)</li>
          <li>Vitest hook tests (5+)</li>
        </ul>
      </section>
    </div>
  );
}
