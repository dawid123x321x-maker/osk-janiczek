/**
 * Test accounts for the logged-in panels. They live in Supabase like real users
 * (e2e-student@osk-janiczek.test, e2e-admin@osk-janiczek.test); the passwords are only in
 * GitHub secrets and in the environment of whoever runs the tests. Without them the panel
 * tests are skipped and only the public pages are checked.
 */
export const accounts = {
  student: { email: process.env.E2E_STUDENT_EMAIL, password: process.env.E2E_STUDENT_PASSWORD },
  admin: { email: process.env.E2E_ADMIN_EMAIL, password: process.env.E2E_ADMIN_PASSWORD },
};

export type Role = keyof typeof accounts;

export const hasAccount = (role: Role) => Boolean(accounts[role].email && accounts[role].password);

export const stateFile = (role: Role) => `tests/.auth/${role}.json`;
