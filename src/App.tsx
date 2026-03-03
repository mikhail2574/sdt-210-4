import { Link, NavLink, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import GroupsPage from "./pages/GroupsPage";
import ExpensesPage from "./pages/ExpensesPage";

function Nav() {
  return (
    <div className="nav">
      <strong>Expense Splitter</strong>
      <NavLink to="/" end>
        Home
      </NavLink>
      <NavLink to="/groups">Groups</NavLink>
      <NavLink to="/expenses">Expenses</NavLink>
      <a className="badge" href="/src/exercises/week4.ts" target="_blank" rel="noreferrer">
        Week4 exercises (TS)
      </a>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <div className="container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/groups" element={<GroupsPage />} />
          <Route path="/expenses" element={<ExpensesPage />} />
          <Route
            path="*"
            element={
              <div className="card">
                <h2>404</h2>
                <p className="muted">That route does not exist.</p>
                <p>
                  Go back to <Link to="/">Home</Link>.
                </p>
              </div>
            }
          />
        </Routes>
      </div>
    </>
  );
}
