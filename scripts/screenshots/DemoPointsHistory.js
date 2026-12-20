// Screenshot builds only: the demo customer's points history (see DemoAuthContext.js).
const daysAgo = (n) => ({ toDate: () => new Date(Date.now() - n * 86400000) });

const ENTRIES = [
  { id: "d1", orderNumber: 1042, amount: 18.4, points: 18, createdAt: daysAgo(2) },
  { id: "d2", orderNumber: 1027, amount: 23.75, points: 23, createdAt: daysAgo(9) },
  { id: "d3", orderNumber: 1011, amount: 12.6, points: 12, createdAt: daysAgo(16) },
];

export const usePointsHistory = () => ENTRIES;
