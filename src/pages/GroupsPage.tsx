import { useMemo, useState } from "react";
import { useExpenseSplitterApp } from "../hooks/ExpenseSplitterContext";

export default function GroupsPage() {
  const { state, addGroup, setActiveGroup } = useExpenseSplitterApp();
  const [name, setName] = useState("New Group");
  const [currency, setCurrency] = useState<"EUR" | "USD" | "GBP">("EUR");

  const groups = useMemo(() => Object.values(state.groups), [state.groups]);

  return (
    <div className="grid">
      <section className="card">
        <h1>Groups</h1>
        <p className="muted">
          Minimal UI: create a group and switch active group. (Members are not edited here yet.)
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <select value={currency} onChange={(e) => setCurrency(e.target.value as typeof currency)}>
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="GBP">GBP</option>
          </select>
          <button
            onClick={() => {
              // For now, new group has no members. Later you will add people + membership UI.
              const id = addGroup(name.trim() || "Untitled", currency, []);
              setActiveGroup(id);
            }}
          >
            Add group
          </button>
        </div>
      </section>

      <section className="card">
        <h2>Existing groups</h2>
        {groups.length === 0 ? (
          <p className="muted">No groups yet.</p>
        ) : (
          <ul>
            {groups.map((g) => (
              <li key={g.id} style={{ marginBottom: 8 }}>
                <strong>{g.name}</strong> <span className="badge">{g.currency}</span>{" "}
                {state.activeGroupId === g.id ? <span className="badge">active</span> : null}
                <div style={{ marginTop: 6 }}>
                  <button onClick={() => setActiveGroup(g.id)}>Set active</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
