export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  STAFF: 'staff',
};

export const PERMISSIONS = {
  // User & System Administration
  'users:manage': [ROLES.ADMIN],
  'users:delete': [ROLES.ADMIN],
  'settings:view': [ROLES.ADMIN],
  'settings:manage': [ROLES.ADMIN],

  // Analytics & Audit Trail
  'reports:view': [ROLES.ADMIN, ROLES.MANAGER],
  'activity:view': [ROLES.ADMIN, ROLES.MANAGER],

  // Inventory & Catalog
  'inventory:view': [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF],
  'inventory:manage': [ROLES.ADMIN, ROLES.MANAGER],

  // Stock Movements & Equipment Borrowing
  'stock:move': [ROLES.ADMIN, ROLES.MANAGER, ROLES.STAFF],
};

export function hasPermission(role, permission) {
  if (!role || !permission) return false;
  const allowed = PERMISSIONS[permission];
  if (!allowed) return false;
  return allowed.includes(role);
}

export const ROUTE_PERMISSIONS = [
  { prefix: '/dashboard/users', permission: 'users:manage' },
  { prefix: '/dashboard/settings', permission: 'settings:view' },
  { prefix: '/dashboard/reports', permission: 'reports:view' },
  { prefix: '/dashboard/activity', permission: 'activity:view' },
];

export function canAccessRoute(role, pathname) {
  const rule = ROUTE_PERMISSIONS.find((r) => pathname.startsWith(r.prefix));
  if (!rule) return true;
  return hasPermission(role, rule.permission);
}
