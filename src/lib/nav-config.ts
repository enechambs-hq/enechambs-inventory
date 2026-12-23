/**
 * Sidebar link definitions, separated from rendering so role visibility can be
 * tested. Icons stay in Sidebar.tsx, keyed by href. The backend independently
 * answers 403 to staff for admin routes.
 */

export interface NavLinkDef {
  href: string;
  label: string;
}

export const STAFF_LINKS: NavLinkDef[] = [
  { href: '/inventory', label: 'Inventory' },
  { href: '/sales', label: 'Sales' },
  { href: '/expenses', label: 'Expenses' },
  { href: '/categories', label: 'Categories' },
  { href: '/suppliers', label: 'Suppliers' },
  { href: '/stock-alerts', label: 'Stock Alerts' },
  { href: '/reports', label: 'Reports' },
];

export const ADMIN_LINKS: NavLinkDef[] = [
  { href: '/dashboard', label: 'Dashboard' },
  ...STAFF_LINKS,
  { href: '/purchases', label: 'Purchases' },
  { href: '/customers', label: 'Customers' },
  { href: '/users', label: 'Users' },
];

/** Only the literal string 'admin' sees admin links; anything else (staff, unknown, signed out) sees the staff set. */
export const linksForRole = (role: string | null | undefined): NavLinkDef[] => (role === 'admin' ? ADMIN_LINKS : STAFF_LINKS);

/** Where a signed-in user lands: the dashboard for admins, inventory for staff. */
export const homeForRole = (role: string | null | undefined): string => (role === 'admin' ? '/dashboard' : '/inventory');

/** Active-link rule: nested routes keep their section highlighted. */
export const isLinkActive = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);
