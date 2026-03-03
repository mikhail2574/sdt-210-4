# Expense Splitter — Project 3

React + TypeScript (strict) + React Router app using an **Expense Splitter** domain.

This repository includes:

- Project 2 requirements (types + routes + pages)
- Project 3 requirements (custom hook + tests + integration)

## Theme

**Expense Splitter** — track shared spending in a group (trip / flatmates) and later compute who owes whom.

## Entities (TypeScript)

Defined in `src/types.ts`:

- `Person`
- `Group`
- `Expense` (+ `ExpenseShare`)
- `Settlement`
- State shape: `AppState`

Includes union types:

- `ExpenseCategory`, `ExpenseStatus`, `SplitMethod`, `CurrencyCode`

## Week 4 Exercises (non-graded)

Answers are in `src/exercises/week4.ts`:

- Quiz state design types
- Hook signatures (design-only)
- useEffect dependency answers (as constants)
- Mapping behaviors → hooks

## Project 3: Custom Hook

### Hook file

`src/hooks/useExpenseSplitter.ts`

### Hook Operations

1. **addPerson(name)** — adds a person to `state.people`
2. **renamePerson(personId, name)** — updates person name (no mutation)
3. **addGroup(name, currency, memberIds)** — adds a group and auto-sets active group if none
4. **setActiveGroup(groupId)** — selects active group (or null)
5. **addExpense(input)** — adds an expense with equal shares
6. **updateExpenseStatus(expenseId, status)** — updates an expense status
7. **deleteExpense(expenseId)** — deletes an expense (immutable)
8. **addSettlement(input)** — adds a settlement payment

### Integration

State is shared across pages via context:

- `src/hooks/ExpenseSplitterContext.tsx`
- Provider is mounted in `src/main.tsx`
- Pages read + modify state through `useExpenseSplitterApp()`

### Running

```bash
npm install
npm run dev
```

### Typecheck (required)

```bash
npm run typecheck
# or
tsc --noEmit
```

### Running Tests

```bash
npm run test
```

## Test Coverage

Hook tests are in `src/hooks/useExpenseSplitter.test.ts` (Vitest + Testing Library):

1. starts from provided initial state
2. adds a person
3. adds a group and sets activeGroupId when none is set
4. adds an expense
5. updates expense status
6. edge case: deleting missing expense does nothing
7. adds a settlement

## AI Usage Statement

AI was used to create basic boilerplate for the project.
