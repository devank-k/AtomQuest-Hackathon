// ============================================================
// data.js — LocalStorage Data Layer
// Simulates a database for the Goal Tracking Portal
// ============================================================

const DB_KEYS = {
  USERS: 'gtp_users',
  SESSIONS: 'gtp_session',
  GOALS: 'gtp_goals',
  CHECKINS: 'gtp_checkins',
  AUDIT: 'gtp_audit',
  NOTIFICATIONS: 'gtp_notifications',
  CYCLES: 'gtp_cycles',
  ESCALATIONS: 'gtp_escalations',
};

// ── Seed Data ────────────────────────────────────────────────

const SEED_USERS = [
  {
    id: 'u1',
    name: 'Arjun Sharma',
    email: 'employee@corp.com',
    password: 'emp123',
    role: 'employee',
    department: 'Sales',
    managerId: 'u3',
    avatar: 'AS',
    designation: 'Sales Executive',
  },
  {
    id: 'u2',
    name: 'Priya Nair',
    email: 'emp2@corp.com',
    password: 'emp123',
    role: 'employee',
    department: 'Sales',
    managerId: 'u3',
    avatar: 'PN',
    designation: 'Business Development Associate',
  },
  {
    id: 'u3',
    name: 'Rahul Mehta',
    email: 'manager@corp.com',
    password: 'mgr123',
    role: 'manager',
    department: 'Sales',
    managerId: 'u4',
    avatar: 'RM',
    designation: 'Sales Manager',
  },
  {
    id: 'u4',
    name: 'Sunita Iyer',
    email: 'admin@corp.com',
    password: 'admin123',
    role: 'admin',
    department: 'HR',
    managerId: null,
    avatar: 'SI',
    designation: 'HR Director',
  },
  {
    id: 'u5',
    name: 'Karan Patel',
    email: 'emp3@corp.com',
    password: 'emp123',
    role: 'employee',
    department: 'Operations',
    managerId: 'u4',
    avatar: 'KP',
    designation: 'Operations Analyst',
  },
];

const THRUST_AREAS = [
  'Revenue Growth',
  'Customer Satisfaction',
  'Operational Excellence',
  'People Development',
  'Digital Transformation',
  'Cost Optimisation',
  'Quality & Compliance',
  'Innovation',
];

const SEED_GOALS = [
  // Arjun's goals (u1) - approved
  {
    id: 'g1',
    employeeId: 'u1',
    thrustArea: 'Revenue Growth',
    title: 'Achieve Q-Annual Sales Target',
    description: 'Exceed annual sales revenue target for the fiscal year',
    uom: 'min_numeric',
    target: 5000000,
    weightage: 40,
    status: 'approved',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: {
      Q1: { actual: 1100000, status: 'on_track', updatedAt: '2025-07-15' },
      Q2: { actual: 2400000, status: 'on_track', updatedAt: '2025-10-20' },
      Q3: { actual: 3600000, status: 'on_track', updatedAt: '2026-01-18' },
      Q4: null,
    },
    createdAt: '2025-05-10',
    approvedAt: '2025-05-15',
    approvedBy: 'u3',
  },
  {
    id: 'g2',
    employeeId: 'u1',
    thrustArea: 'Customer Satisfaction',
    title: 'Improve NPS Score',
    description: 'Increase Net Promoter Score from baseline of 35 to 50',
    uom: 'min_percent',
    target: 50,
    weightage: 20,
    status: 'approved',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: {
      Q1: { actual: 38, status: 'on_track', updatedAt: '2025-07-15' },
      Q2: { actual: 43, status: 'on_track', updatedAt: '2025-10-20' },
      Q3: { actual: 47, status: 'on_track', updatedAt: '2026-01-18' },
      Q4: null,
    },
    createdAt: '2025-05-10',
    approvedAt: '2025-05-15',
    approvedBy: 'u3',
  },
  {
    id: 'g3',
    employeeId: 'u1',
    thrustArea: 'Operational Excellence',
    title: 'Reduce Customer Response TAT',
    description: 'Reduce average customer response turnaround time',
    uom: 'max_numeric',
    target: 4,
    weightage: 20,
    status: 'approved',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: {
      Q1: { actual: 6, status: 'not_started', updatedAt: '2025-07-15' },
      Q2: { actual: 5, status: 'on_track', updatedAt: '2025-10-20' },
      Q3: { actual: 4.2, status: 'on_track', updatedAt: '2026-01-18' },
      Q4: null,
    },
    createdAt: '2025-05-10',
    approvedAt: '2025-05-15',
    approvedBy: 'u3',
  },
  {
    id: 'g4',
    employeeId: 'u1',
    thrustArea: 'Quality & Compliance',
    title: 'Zero Safety Incidents',
    description: 'Maintain zero workplace safety incidents throughout the year',
    uom: 'zero',
    target: 0,
    weightage: 10,
    status: 'approved',
    quarter: '2025-26',
    sharedGoal: true,
    primaryOwnerId: 'u3',
    achievements: {
      Q1: { actual: 0, status: 'completed', updatedAt: '2025-07-15' },
      Q2: { actual: 0, status: 'completed', updatedAt: '2025-10-20' },
      Q3: { actual: 0, status: 'completed', updatedAt: '2026-01-18' },
      Q4: null,
    },
    createdAt: '2025-05-12',
    approvedAt: '2025-05-15',
    approvedBy: 'u3',
  },
  {
    id: 'g5',
    employeeId: 'u1',
    thrustArea: 'People Development',
    title: 'Complete Leadership Training',
    description: 'Finish the advanced leadership development program by Q3',
    uom: 'timeline',
    target: '2026-01-31',
    weightage: 10,
    status: 'approved',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: {
      Q1: { actual: null, status: 'not_started', updatedAt: '2025-07-15' },
      Q2: { actual: null, status: 'on_track', updatedAt: '2025-10-20' },
      Q3: { actual: '2026-01-28', status: 'completed', updatedAt: '2026-01-28' },
      Q4: null,
    },
    createdAt: '2025-05-10',
    approvedAt: '2025-05-15',
    approvedBy: 'u3',
  },

  // Priya's goals (u2) - pending approval
  {
    id: 'g6',
    employeeId: 'u2',
    thrustArea: 'Revenue Growth',
    title: 'New Client Acquisition',
    description: 'Acquire 15 new enterprise clients this fiscal year',
    uom: 'min_numeric',
    target: 15,
    weightage: 35,
    status: 'submitted',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: { Q1: null, Q2: null, Q3: null, Q4: null },
    createdAt: '2025-05-11',
    approvedAt: null,
    approvedBy: null,
  },
  {
    id: 'g7',
    employeeId: 'u2',
    thrustArea: 'Customer Satisfaction',
    title: 'Client Retention Rate',
    description: 'Maintain 90% client retention through proactive relationship management',
    uom: 'min_percent',
    target: 90,
    weightage: 35,
    status: 'submitted',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: { Q1: null, Q2: null, Q3: null, Q4: null },
    createdAt: '2025-05-11',
    approvedAt: null,
    approvedBy: null,
  },
  {
    id: 'g8',
    employeeId: 'u2',
    thrustArea: 'Quality & Compliance',
    title: 'Zero Safety Incidents',
    description: 'Maintain zero workplace safety incidents throughout the year',
    uom: 'zero',
    target: 0,
    weightage: 10,
    status: 'submitted',
    quarter: '2025-26',
    sharedGoal: true,
    primaryOwnerId: 'u3',
    achievements: { Q1: null, Q2: null, Q3: null, Q4: null },
    createdAt: '2025-05-12',
    approvedAt: null,
    approvedBy: null,
  },
  {
    id: 'g9',
    employeeId: 'u2',
    thrustArea: 'Digital Transformation',
    title: 'CRM Adoption & Data Quality',
    description: 'Achieve 95% CRM data completeness for all client records',
    uom: 'min_percent',
    target: 95,
    weightage: 20,
    status: 'submitted',
    quarter: '2025-26',
    sharedGoal: false,
    primaryOwnerId: null,
    achievements: { Q1: null, Q2: null, Q3: null, Q4: null },
    createdAt: '2025-05-11',
    approvedAt: null,
    approvedBy: null,
  },
];

const SEED_CHECKINS = [
  {
    id: 'ci1',
    goalId: 'g1',
    employeeId: 'u1',
    managerId: 'u3',
    quarter: 'Q1',
    comment: 'Good start. Arjun is on track. Focus on enterprise segment in Q2 to bridge the gap.',
    createdAt: '2025-07-20',
  },
  {
    id: 'ci2',
    goalId: 'g2',
    employeeId: 'u1',
    managerId: 'u3',
    quarter: 'Q1',
    comment: 'NPS improvement is encouraging. Recommend running a focused customer feedback drive.',
    createdAt: '2025-07-20',
  },
  {
    id: 'ci3',
    goalId: 'g1',
    employeeId: 'u1',
    managerId: 'u3',
    quarter: 'Q2',
    comment: 'Strong H1 performance. Q3 needs to close the enterprise deal pipeline.',
    createdAt: '2025-10-25',
  },
];

const SEED_AUDIT = [
  {
    id: 'a1',
    targetType: 'goal',
    targetId: 'g1',
    action: 'Goal approved',
    performedBy: 'u3',
    performedAt: '2025-05-15T10:30:00',
    details: 'Goal approved by manager. Status changed from submitted → approved.',
  },
  {
    id: 'a2',
    targetType: 'goal',
    targetId: 'g2',
    action: 'Goal approved',
    performedBy: 'u3',
    performedAt: '2025-05-15T10:31:00',
    details: 'Goal approved by manager. Status changed from submitted → approved.',
  },
  {
    id: 'a3',
    targetType: 'achievement',
    targetId: 'g1',
    action: 'Q1 achievement updated',
    performedBy: 'u1',
    performedAt: '2025-07-15T09:00:00',
    details: 'Q1 actual set to 1,100,000. Status: On Track.',
  },
];

const SEED_CYCLES = {
  currentYear: '2025-26',
  goalSettingOpen: true,
  quarters: {
    Q1: { label: 'Q1 Check-in (July)', open: true, month: 7 },
    Q2: { label: 'Q2 Check-in (October)', open: true, month: 10 },
    Q3: { label: 'Q3 Check-in (January)', open: true, month: 1 },
    Q4: { label: 'Q4 / Annual (March-April)', open: false, month: 3 },
  },
};

// ── Init / Seed ──────────────────────────────────────────────

function initDB() {
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem(DB_KEYS.GOALS)) {
    localStorage.setItem(DB_KEYS.GOALS, JSON.stringify(SEED_GOALS));
  }
  if (!localStorage.getItem(DB_KEYS.CHECKINS)) {
    localStorage.setItem(DB_KEYS.CHECKINS, JSON.stringify(SEED_CHECKINS));
  }
  if (!localStorage.getItem(DB_KEYS.AUDIT)) {
    localStorage.setItem(DB_KEYS.AUDIT, JSON.stringify(SEED_AUDIT));
  }
  if (!localStorage.getItem(DB_KEYS.CYCLES)) {
    localStorage.setItem(DB_KEYS.CYCLES, JSON.stringify(SEED_CYCLES));
  }
  if (!localStorage.getItem(DB_KEYS.NOTIFICATIONS)) {
    localStorage.setItem(DB_KEYS.NOTIFICATIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.ESCALATIONS)) {
    localStorage.setItem(DB_KEYS.ESCALATIONS, JSON.stringify([]));
  }
}

function resetDB() {
  Object.values(DB_KEYS).forEach(k => localStorage.removeItem(k));
  initDB();
}

// ── Generic CRUD ─────────────────────────────────────────────

function getAll(key) {
  return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveAll(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getById(key, id) {
  return getAll(key).find(item => item.id === id) || null;
}

function upsert(key, item) {
  const all = getAll(key);
  const idx = all.findIndex(i => i.id === item.id);
  if (idx >= 0) all[idx] = item;
  else all.push(item);
  saveAll(key, all);
  return item;
}

function deleteById(key, id) {
  const all = getAll(key).filter(i => i.id !== id);
  saveAll(key, all);
}

function generateId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
}

// ── User Operations ──────────────────────────────────────────

const Users = {
  getAll: () => getAll(DB_KEYS.USERS),
  getById: (id) => getById(DB_KEYS.USERS, id),
  getByEmail: (email) => getAll(DB_KEYS.USERS).find(u => u.email === email),
  getByManager: (managerId) => getAll(DB_KEYS.USERS).filter(u => u.managerId === managerId),
  getByRole: (role) => getAll(DB_KEYS.USERS).filter(u => u.role === role),
  upsert: (user) => upsert(DB_KEYS.USERS, user),
  create: (data) => {
    const user = { id: generateId('u'), ...data };
    return upsert(DB_KEYS.USERS, user);
  },
};

// ── Goal Operations ──────────────────────────────────────────

const Goals = {
  getAll: () => getAll(DB_KEYS.GOALS),
  getById: (id) => getById(DB_KEYS.GOALS, id),
  getByEmployee: (employeeId) => getAll(DB_KEYS.GOALS).filter(g => g.employeeId === employeeId),
  getByManager: (managerId) => {
    const employees = Users.getByManager(managerId).map(u => u.id);
    return getAll(DB_KEYS.GOALS).filter(g => employees.includes(g.employeeId));
  },
  getPendingApproval: (managerId) => {
    const employees = Users.getByManager(managerId).map(u => u.id);
    return getAll(DB_KEYS.GOALS).filter(g => employees.includes(g.employeeId) && g.status === 'submitted');
  },
  upsert: (goal) => upsert(DB_KEYS.GOALS, goal),
  create: (data) => {
    const goal = {
      id: generateId('g'),
      createdAt: new Date().toISOString().split('T')[0],
      approvedAt: null,
      approvedBy: null,
      achievements: { Q1: null, Q2: null, Q3: null, Q4: null },
      ...data,
    };
    return upsert(DB_KEYS.GOALS, goal);
  },
  delete: (id) => deleteById(DB_KEYS.GOALS, id),

  // Validate weightage rules
  validateWeightage: (employeeId, goals, excludeId = null) => {
    const errors = [];
    const relevant = goals.filter(g => !excludeId || g.id !== excludeId);
    const total = relevant.reduce((s, g) => s + Number(g.weightage || 0), 0);
    if (total > 100) errors.push(`Total weightage (${total}%) exceeds 100%`);
    if (relevant.length > 8) errors.push('Maximum 8 goals allowed per employee');
    relevant.forEach(g => {
      if (Number(g.weightage) < 10) errors.push(`Goal "${g.title}" has weightage below minimum 10%`);
    });
    return errors;
  },
};

// ── Check-in Operations ──────────────────────────────────────

const Checkins = {
  getAll: () => getAll(DB_KEYS.CHECKINS),
  getByGoal: (goalId, quarter) =>
    getAll(DB_KEYS.CHECKINS).filter(c => c.goalId === goalId && (!quarter || c.quarter === quarter)),
  getByEmployee: (employeeId) =>
    getAll(DB_KEYS.CHECKINS).filter(c => c.employeeId === employeeId),
  getByManager: (managerId) =>
    getAll(DB_KEYS.CHECKINS).filter(c => c.managerId === managerId),
  create: (data) => {
    const ci = { id: generateId('ci'), createdAt: new Date().toISOString(), ...data };
    return upsert(DB_KEYS.CHECKINS, ci);
  },
};

// ── Audit Log ────────────────────────────────────────────────

const Audit = {
  getAll: () => getAll(DB_KEYS.AUDIT),
  log: (action, targetType, targetId, performedBy, details) => {
    const entry = {
      id: generateId('a'),
      action,
      targetType,
      targetId,
      performedBy,
      performedAt: new Date().toISOString(),
      details,
    };
    const all = getAll(DB_KEYS.AUDIT);
    all.unshift(entry);
    saveAll(DB_KEYS.AUDIT, all);
    return entry;
  },
};

// ── Cycle Management ─────────────────────────────────────────

const Cycles = {
  get: () => JSON.parse(localStorage.getItem(DB_KEYS.CYCLES) || 'null') || SEED_CYCLES,
  save: (cycles) => localStorage.setItem(DB_KEYS.CYCLES, JSON.stringify(cycles)),
  isQuarterOpen: (quarter) => {
    const c = Cycles.get();
    return c.quarters[quarter]?.open || false;
  },
  toggleQuarter: (quarter) => {
    const c = Cycles.get();
    if (c.quarters[quarter]) {
      c.quarters[quarter].open = !c.quarters[quarter].open;
      Cycles.save(c);
    }
  },
  toggleGoalSetting: () => {
    const c = Cycles.get();
    c.goalSettingOpen = !c.goalSettingOpen;
    Cycles.save(c);
  },
};

// ── Notifications ────────────────────────────────────────────

const Notifications = {
  getAll: () => getAll(DB_KEYS.NOTIFICATIONS),
  getForUser: (userId) => getAll(DB_KEYS.NOTIFICATIONS).filter(n => n.userId === userId),
  getUnread: (userId) =>
    getAll(DB_KEYS.NOTIFICATIONS).filter(n => n.userId === userId && !n.read),
  add: (userId, message, type = 'info', link = null) => {
    const n = {
      id: generateId('n'),
      userId,
      message,
      type,
      link,
      read: false,
      createdAt: new Date().toISOString(),
    };
    const all = getAll(DB_KEYS.NOTIFICATIONS);
    all.unshift(n);
    saveAll(DB_KEYS.NOTIFICATIONS, all);
    return n;
  },
  markRead: (id) => {
    const all = getAll(DB_KEYS.NOTIFICATIONS);
    const n = all.find(x => x.id === id);
    if (n) { n.read = true; saveAll(DB_KEYS.NOTIFICATIONS, all); }
  },
  markAllRead: (userId) => {
    const all = getAll(DB_KEYS.NOTIFICATIONS).map(n =>
      n.userId === userId ? { ...n, read: true } : n
    );
    saveAll(DB_KEYS.NOTIFICATIONS, all);
  },
};

// ── Scoring Engine ───────────────────────────────────────────

const Scoring = {
  compute: (goal, quarter) => {
    const ach = goal.achievements?.[quarter];
    if (!ach || ach.actual === null || ach.actual === undefined) return null;

    const { uom, target } = goal;
    const actual = ach.actual;

    switch (uom) {
      case 'min_numeric':
      case 'min_percent':
        return Math.min((actual / target) * 100, 150); // cap at 150%
      case 'max_numeric':
      case 'max_percent':
        if (actual === 0) return 0;
        return Math.min((target / actual) * 100, 150);
      case 'timeline': {
        if (!actual) return 0;
        const deadline = new Date(target);
        const completion = new Date(actual);
        if (completion <= deadline) return 100;
        const overdueDays = (completion - deadline) / (1000 * 60 * 60 * 24);
        return Math.max(0, 100 - overdueDays * 2);
      }
      case 'zero':
        return actual === 0 ? 100 : 0;
      default:
        return null;
    }
  },

  overallScore: (goals, quarter) => {
    let totalWeight = 0;
    let weightedScore = 0;
    goals.forEach(g => {
      const score = Scoring.compute(g, quarter);
      if (score !== null) {
        totalWeight += g.weightage;
        weightedScore += score * g.weightage;
      }
    });
    return totalWeight > 0 ? weightedScore / totalWeight : null;
  },

  label: (score) => {
    if (score === null) return { text: 'N/A', cls: 'neutral' };
    if (score >= 100) return { text: 'Exceeds Target', cls: 'excellent' };
    if (score >= 80) return { text: 'On Track', cls: 'good' };
    if (score >= 60) return { text: 'Needs Attention', cls: 'warning' };
    return { text: 'At Risk', cls: 'danger' };
  },
};

// ── Thrust Areas ─────────────────────────────────────────────

const ThrustAreas = {
  getAll: () => THRUST_AREAS,
};

// ── Escalations ──────────────────────────────────────────────

const Escalations = {
  getAll: () => getAll(DB_KEYS.ESCALATIONS),
  add: (data) => {
    const e = { id: generateId('esc'), createdAt: new Date().toISOString(), resolved: false, ...data };
    return upsert(DB_KEYS.ESCALATIONS, e);
  },
  resolve: (id) => {
    const all = getAll(DB_KEYS.ESCALATIONS);
    const e = all.find(x => x.id === id);
    if (e) { e.resolved = true; saveAll(DB_KEYS.ESCALATIONS, all); }
  },

  // Check for escalation conditions
  checkAll: () => {
    const cycles = Cycles.get();
    const goals = Goals.getAll();
    const users = Users.getAll();
    const now = new Date();

    users.filter(u => u.role === 'employee').forEach(emp => {
      const empGoals = goals.filter(g => g.employeeId === emp.id);
      if (cycles.goalSettingOpen && empGoals.length === 0) {
        const existing = Escalations.getAll().find(
          e => e.type === 'no_goals' && e.employeeId === emp.id && !e.resolved
        );
        if (!existing) {
          Escalations.add({
            type: 'no_goals',
            employeeId: emp.id,
            managerId: emp.managerId,
            message: `${emp.name} has not submitted any goals yet.`,
          });
          if (emp.managerId) {
            Notifications.add(
              emp.managerId,
              `⚠️ ${emp.name} has not submitted goals. Goal setting window is open.`,
              'warning'
            );
          }
        }
      }
    });
  },
};

// ── Export ───────────────────────────────────────────────────

window.DB = {
  init: initDB,
  reset: resetDB,
  Users,
  Goals,
  Checkins,
  Audit,
  Cycles,
  Notifications,
  Scoring,
  ThrustAreas,
  Escalations,
  THRUST_AREAS,
};
