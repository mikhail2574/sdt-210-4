import type { AppState } from "./types";

export const sampleState: AppState = {
  activeGroupId: "g-berlin-trip",
  people: {
    "p-misha": { id: "p-misha", name: "Misha" },
    "p-alex": { id: "p-alex", name: "Alex" },
    "p-sara": { id: "p-sara", name: "Sara" },
  },
  groups: {
    "g-berlin-trip": {
      id: "g-berlin-trip",
      name: "Berlin Weekend",
      memberIds: ["p-misha", "p-alex", "p-sara"],
      currency: "EUR",
    },
  },
  expenses: {
    "e-1": {
      id: "e-1",
      groupId: "g-berlin-trip",
      title: "Groceries",
      amountCents: 3890,
      paidByPersonId: "p-misha",
      category: "food",
      status: "confirmed",
      splitMethod: "equal",
      shares: [
        { personId: "p-misha", fraction: 1 / 3 },
        { personId: "p-alex", fraction: 1 / 3 },
        { personId: "p-sara", fraction: 1 / 3 },
      ],
      createdAtIso: "2026-03-01T18:20:00.000Z",
    },
    "e-2": {
      id: "e-2",
      groupId: "g-berlin-trip",
      title: "U-Bahn tickets",
      amountCents: 1440,
      paidByPersonId: "p-sara",
      category: "transport",
      status: "confirmed",
      splitMethod: "equal",
      shares: [
        { personId: "p-misha", fraction: 1 / 3 },
        { personId: "p-alex", fraction: 1 / 3 },
        { personId: "p-sara", fraction: 1 / 3 },
      ],
      createdAtIso: "2026-03-01T19:05:00.000Z",
    },
  },
  settlements: {
    "s-1": {
      id: "s-1",
      groupId: "g-berlin-trip",
      fromPersonId: "p-alex",
      toPersonId: "p-misha",
      amountCents: 1300,
      createdAtIso: "2026-03-02T10:00:00.000Z",
      note: "Cash",
    },
  },
};
