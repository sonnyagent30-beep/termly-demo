/**
 * Demo data for the Termly prototype.
 *
 * Every student, guardian, bill line and payment below is invented. It exists so
 * the screens have something believable to render. Nothing here comes from a real
 * school, and none of it should be read as a real balance owed by a real family.
 *
 * The arrays are generated once at module load from a fixed seed, so every build
 * and every screen sees the same numbers. All counts, totals and percentages are
 * derived in this file (see the `totals`, `classes` and `studentRows` exports) —
 * no screen types a figure by hand.
 */

export const brand = {
  product: "Termly",
  tagline: "School fees, without the shoebox.",
  school: "Adebowa Grove College",
  address: "9 Oba Yekini Elegushi Road, Lekki Phase 1, Lagos",
  desk: "Bursar's desk",
  prototypeNote:
    "PROTOTYPE — a front-end concept of the school fees tool. No database, no payments, no login. Every student, bill and figure is invented.",
  repoNote: "Front end only: Next.js, static export, no API.",
};

export const term = {
  name: "First Term",
  session: "2026/2027",
  label: "First Term · 2026/2027",
  dueDate: "2026-10-09",
  snapshot: "2026-10-20",
};

export const nav = [
  { href: "/", label: "Today", short: "Today", icon: "grid" },
  { href: "/students", label: "Students", short: "Students", icon: "users" },
  { href: "/billing", label: "Billing", short: "Billing", icon: "bill" },
  { href: "/payments", label: "Payments", short: "Payments", icon: "wallet" },
  { href: "/about", label: "About this demo", short: "About", icon: "info" },
] as const;

/* ── School structure ─────────────────────────────────────── */

export const LEVY = 25_000;
export const ACCEPTANCE = 50_000;

interface ClassConfig {
  name: string;
  tuition: number;
  books: number;
  /** How reliably this class's parents settle, used only to invent payments. */
  rate: number;
}

export const CLASSES: ClassConfig[] = [
  { name: "Primary 4", tuition: 168_000, books: 34_000, rate: 0.78 },
  { name: "Primary 5", tuition: 174_000, books: 35_000, rate: 0.74 },
  { name: "Primary 6", tuition: 181_000, books: 36_000, rate: 0.71 },
  { name: "JSS1", tuition: 196_000, books: 38_000, rate: 0.66 },
  { name: "JSS2", tuition: 202_000, books: 39_000, rate: 0.63 },
  { name: "JSS3", tuition: 209_000, books: 40_000, rate: 0.58 },
  { name: "SS1", tuition: 231_000, books: 42_000, rate: 0.54 },
  { name: "SS2", tuition: 244_000, books: 44_000, rate: 0.49 },
];

const PER_CLASS = 30;

/* ── Invented names ───────────────────────────────────────── */

const SURNAMES = [
  "Adeyemi", "Okafor", "Okonkwo", "Nwosu", "Adebayo", "Balogun", "Lawal",
  "Mohammed", "Idris", "Osei", "Ezeocha", "Ugochukwu", "Igbokwe", "Afolabi",
  "Akinsola", "Ogundimu", "Olatunji", "Ajayi", "Omotosho", "Dikko", "Sani",
  "Bello", "Yakubu", "Danjuma", "Inuwa", "Tijani", "Adeosun", "Nnadi",
  "Onwuka", "Mbah", "Ehimare", "Osagie", "Adugbe", "Okpaku", "Chukwuma",
  "Ibrahim", "Abubakar", "Ojo", "Falade", "Aremu", "Igbinoba",
];

const FIRST_NAMES = [
  "Chinedu", "Amara", "Olumide", "Ngozi", "Emeka", "Zainab", "Bisi", "Femi",
  "Kelechi", "Sade", "Chiamaka", "Yusuf", "Halima", "Temitope", "Ifeoma",
  "Seyi", "Adaeze", "Suleiman", "Rukayat", "Jide", "Amina", "Chibuzor",
  "Tolani", "Hauwa", "Eseyi", "Precious", "Ireti", "Bolaji", "Ujunwa",
  "Nneka", "Damilola", "Aisha", "Gbolahan", "Ogechi", "Folasade", "Samiu",
  "Ifeanyi", "Mercy", "Tunrayo", "Kelechi",
];

const GUARDIANS: [string, "m" | "f"][] = [
  ["Emeka", "m"], ["Ngozi", "f"], ["Ibrahim", "m"], ["Aisha", "f"], ["Bisi", "f"],
  ["Kunle", "m"], ["Chinedu", "m"], ["Zainab", "f"], ["Sani", "m"], ["Folake", "f"],
  ["Tunde", "m"], ["Amaka", "f"], ["Yusuf", "m"], ["Nkechi", "f"], ["Rotimi", "m"],
  ["Hafsat", "f"], ["Sola", "m"], ["Nnamdi", "m"], ["Bukola", "f"], ["Idris", "m"],
  ["Titi", "f"], ["Saidu", "m"], ["Chika", "f"], ["Bamidele", "m"],
];

function titleFor(gender: "m" | "f"): string {
  if (gender === "m") return "Mr.";
  return rng() < 0.82 ? "Mrs." : "Ms.";
}

/* ── Deterministic pseudo-random generator ────────────────── */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rng = mulberry32(20261020);

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(rng() * list.length)];
}

function roundTo(n: number, step: number): number {
  return Math.round(n / step) * step;
}

function addDays(iso: string, days: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function ref(): string {
  let out = "PLD-";
  for (let i = 0; i < 8; i += 1) {
    out += "0123456789abcdef"[Math.floor(rng() * 16)];
  }
  return out;
}

/* ── Students and bills ───────────────────────────────────── */

export interface Student {
  id: string;
  name: string;
  className: string;
  guardian: string;
  isNew: boolean;
  /** A note on file that the family is paying by arrangement — not in arrears. */
  arrangement: boolean;
  tuition: number;
  levy: number;
  books: number;
  acceptance: number;
  bill: number;
}

function uniqueName(used: Set<string>): { name: string; surname: string } {
  for (let attempt = 0; attempt < 2000; attempt += 1) {
    const surname = pick(SURNAMES);
    const name = `${pick(FIRST_NAMES)} ${surname}`;
    if (!used.has(name)) {
      used.add(name);
      return { name, surname };
    }
  }
  throw new Error("Name pool exhausted");
}

function buildStudents(): Student[] {
  const used = new Set<string>();
  const out: Student[] = [];

  CLASSES.forEach((config, classIndex) => {
    for (let k = 0; k < PER_CLASS; k += 1) {
      const index = classIndex * PER_CLASS + k;
      const { name, surname } = uniqueName(used);
      const isNew = index % 19 === 0;
      const arrangement = !isNew && index % 11 === 0;
      const acceptance = isNew ? ACCEPTANCE : 0;
      const bill = config.tuition + LEVY + config.books + acceptance;

      const guardian = pick(GUARDIANS);
      out.push({
        id: `AG-${1001 + index}`,
        name,
        className: config.name,
        guardian: `${titleFor(guardian[1])} ${guardian[0]} ${surname}`,
        isNew,
        arrangement,
        tuition: config.tuition,
        levy: LEVY,
        books: config.books,
        acceptance,
        bill,
      });
    }
  });

  return out;
}

export const students = buildStudents();

/* ── Payments (Paystack-style ledger) ─────────────────────── */

export type PaymentStatus = "completed" | "pending" | "failed";

export interface Payment {
  ref: string;
  studentId: string;
  studentName: string;
  className: string;
  amount: number;
  date: string;
  status: PaymentStatus;
  method: "Card" | "Transfer" | "USSD";
}

const METHODS: Payment["method"][] = ["Card", "Transfer", "USSD"];

function buildPayments(): Payment[] {
  const out: Payment[] = [];
  const classRate = new Map(CLASSES.map((c) => [c.name, c.rate]));
  const start = "2026-09-14";

  students.forEach((student, index) => {
    const reliability = classRate.get(student.className) ?? 0.6;
    // Full settlement, a part payment, or nothing — weighted by class.
    const fullProb = 0.42 + (reliability - 0.6) * 0.5;
    const partialProb = 0.34;
    const roll = rng();
    const settled = roll < fullProb;
    const partial = !settled && roll < fullProb + partialProb;
    if (!settled && !partial) return;

    const amount = settled
      ? student.bill
      : Math.min(student.bill - 1_000, roundTo(student.bill * (0.3 + rng() * 0.45), 1_000));

    const statusRoll = rng();
    const status: PaymentStatus =
      statusRoll < 0.028 ? "pending" : statusRoll < 0.052 ? "failed" : "completed";

    out.push({
      ref: ref(),
      studentId: student.id,
      studentName: student.name,
      className: student.className,
      amount,
      date: addDays(start, Math.floor(rng() * 36)),
      status,
      method: METHODS[(index + Math.floor(rng() * 3)) % 3],
    });
  });

  return out;
}

export const payments = buildPayments().sort((a, b) => (a.date < b.date ? 1 : -1));

/* ── Derived views ────────────────────────────────────────── */

export type AccountStatus = "Paid" | "On arrangement" | "Payment pending" | "Overdue";

export interface StudentRow extends Student {
  paid: number;
  balance: number;
  status: AccountStatus;
}

const completedByStudent = new Map<string, number>();
const pendingStudents = new Set<string>();

payments.forEach((p) => {
  if (p.status === "completed") {
    completedByStudent.set(p.studentId, (completedByStudent.get(p.studentId) ?? 0) + p.amount);
  }
  if (p.status === "pending") pendingStudents.add(p.studentId);
});

export const studentRows: StudentRow[] = students.map((student) => {
  const paid = completedByStudent.get(student.id) ?? 0;
  const balance = Math.max(0, student.bill - paid);
  let status: AccountStatus;
  if (balance <= 0) status = "Paid";
  else if (pendingStudents.has(student.id)) status = "Payment pending";
  else if (student.arrangement) status = "On arrangement";
  else status = "Overdue";
  return { ...student, paid, balance, status };
});

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
const sumWhere = <T,>(rows: T[], f: (row: T) => number) => sum(rows.map(f));

export const totals = (() => {
  const expected = sumWhere(studentRows, (s) => s.bill);
  const collected = sumWhere(studentRows, (s) => s.paid);
  const overdueRows = studentRows.filter((s) => s.status === "Overdue");
  const arrangementRows = studentRows.filter((s) => s.status === "On arrangement");
  const pending = payments.filter((p) => p.status === "pending");
  const failed = payments.filter((p) => p.status === "failed");
  const newRows = studentRows.filter((s) => s.isNew);

  return {
    students: studentRows.length,
    classCount: CLASSES.length,
    expected,
    collected,
    outstanding: expected - collected,
    rate: expected === 0 ? 0 : Math.round((collected / expected) * 1000) / 10,
    settled: studentRows.filter((s) => s.balance === 0).length,
    owing: studentRows.filter((s) => s.balance > 0).length,
    overdue: overdueRows.length,
    overdueTotal: sumWhere(overdueRows, (s) => s.balance),
    arrangement: arrangementRows.length,
    arrangementTotal: sumWhere(arrangementRows, (s) => s.balance),
    pendingCount: pending.length,
    pendingTotal: sumWhere(pending, (p) => p.amount),
    failedCount: failed.length,
    failedTotal: sumWhere(failed, (p) => p.amount),
    newStudents: newRows.length,
    newTotal: sumWhere(newRows, (s) => s.acceptance),
    largestOverdue: [...overdueRows].sort((a, b) => b.balance - a.balance),
    payments: payments.length,
  };
})();

export interface ClassRollup {
  name: string;
  students: number;
  expected: number;
  collected: number;
  outstanding: number;
  rate: number;
}

export const classes: ClassRollup[] = CLASSES.map((c) => {
  const rows = studentRows.filter((s) => s.className === c.name);
  const expected = sumWhere(rows, (s) => s.bill);
  const collected = sumWhere(rows, (s) => s.paid);
  return {
    name: c.name,
    students: rows.length,
    expected,
    collected,
    outstanding: expected - collected,
    rate: expected === 0 ? 0 : Math.round((collected / expected) * 1000) / 10,
  };
});

export const weakestClass = [...classes].sort((a, b) => a.rate - b.rate)[0];
export const strongestClass = [...classes].sort((a, b) => b.rate - a.rate)[0];

/** Whole days between the bill due date and the demo snapshot. */
export const daysSinceDue = Math.round(
  (new Date(`${term.snapshot}T00:00:00Z`).getTime() -
    new Date(`${term.dueDate}T00:00:00Z`).getTime()) /
    86400000,
);
