// ============================================================
// auth.js — Authentication & Session Management
// ============================================================

const Auth = {
  SESSION_KEY: 'gtp_session',

  login(email, password) {
    const user = DB.Users.getByEmail(email.trim().toLowerCase());
    if (!user) return { success: false, error: 'No account found with this email address.' };
    if (user.password !== password) return { success: false, error: 'Incorrect password.' };

    const session = {
      userId: user.id,
      role: user.role,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      loginAt: new Date().toISOString(),
    };
    sessionStorage.setItem(Auth.SESSION_KEY, JSON.stringify(session));
    return { success: true, user, session };
  },

  logout() {
    sessionStorage.removeItem(Auth.SESSION_KEY);
    window.location.href = 'index.html';
  },

  getSession() {
    const s = sessionStorage.getItem(Auth.SESSION_KEY);
    return s ? JSON.parse(s) : null;
  },

  getCurrentUser() {
    const session = Auth.getSession();
    if (!session) return null;
    return DB.Users.getById(session.userId);
  },

  requireAuth(allowedRoles = []) {
    const session = Auth.getSession();
    if (!session) {
      window.location.href = 'index.html';
      return null;
    }
    if (allowedRoles.length > 0 && !allowedRoles.includes(session.role)) {
      window.location.href = 'index.html';
      return null;
    }
    return session;
  },

  switchDemo(role) {
    // Quick-switch for demo purposes
    const demoCredentials = {
      employee: { email: 'employee@corp.com', password: 'emp123' },
      manager: { email: 'manager@corp.com', password: 'mgr123' },
      admin: { email: 'admin@corp.com', password: 'admin123' },
    };
    const creds = demoCredentials[role];
    if (creds) {
      const result = Auth.login(creds.email, creds.password);
      if (result.success) {
        Auth.redirectByRole(result.session.role);
      }
    }
  },

  redirectByRole(role) {
    switch (role) {
      case 'employee':
        window.location.href = 'employee.html';
        break;
      case 'manager':
        window.location.href = 'manager.html';
        break;
      case 'admin':
        window.location.href = 'admin.html';
        break;
      default:
        window.location.href = 'index.html';
    }
  },
};

window.Auth = Auth;
