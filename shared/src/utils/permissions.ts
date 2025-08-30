import { UserRole, Resource, Action } from '../types/auth.types';

// Permission mapping for each role
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [UserRole.STUDENT]: [
    'students:read:own',
    'contracts:read:own',
    'hours:create:own',
    'hours:read:own',
    'hours:update:own',
    'payments:read:own',
    'documents:create:own',
    'documents:read:own'
  ],
  [UserRole.HR_MANAGER]: [
    'students:read',
    'students:update',
    'students:block',
    'contracts:create',
    'contracts:read',
    'contracts:update',
    'contracts:approve',
    'hours:read',
    'hours:validate',
    'documents:read',
    'documents:validate',
    'users:create:students',
    'users:read',
    'users:update'
  ],
  [UserRole.DEPARTMENT_MANAGER]: [
    'students:read:department',
    'contracts:read:department',
    'hours:read:department',
    'hours:certify:department',
    'budgets:read:department',
    'budgets:update:department',
    'activityplans:create:department',
    'activityplans:read:department',
    'activityplans:update:department',
    'payments:read:department',
    'reports:read:department'
  ],
  [UserRole.RAF]: [
    'students:read:department',
    'contracts:read:department',
    'hours:read:department',
    'hours:certify:department',
    'budgets:create:department',
    'budgets:read:department',
    'budgets:update:department',
    'budgets:delete:department',
    'activityplans:create:department',
    'activityplans:read:department',
    'activityplans:update:department',
    'activityplans:delete:department',
    'payments:read:department',
    'reports:read:department',
    'reports:export:department'
  ],
  [UserRole.FINANCE_OFFICER]: [
    'payments:read',
    'payments:create',
    'payments:update',
    'payments:process',
    'payments:export',
    'budgets:read',
    'budgets:update',
    'contracts:read',
    'hours:read',
    'reports:read',
    'reports:export'
  ],
  [UserRole.SYSTEM_ADMIN]: [
    'users:create',
    'users:read',
    'users:update',
    'users:delete',
    'tenants:create',
    'tenants:read',
    'tenants:update',
    'tenants:delete',
    'settings:read',
    'settings:update',
    'integrations:read',
    'integrations:update',
    'audit:read',
    'system:read'
  ],
  [UserRole.SUPERVISOR]: [
    'students:read:supervised',
    'contracts:read:supervised',
    'hours:read:supervised',
    'hours:validate:supervised',
    'reports:read:supervised'
  ]
};

export function hasPermission(
  userRole: UserRole,
  resource: Resource,
  action: Action,
  scope?: 'own' | 'department' | 'supervised'
): boolean {
  const permissions = ROLE_PERMISSIONS[userRole];
  const permission = scope ? `${resource}:${action}:${scope}` : `${resource}:${action}`;
  
  return permissions.includes(permission) || permissions.includes(`${resource}:${action}`);
}

export function canAccessResource(
  userRole: UserRole,
  resource: Resource,
  action: Action,
  context?: {
    isOwn?: boolean;
    isDepartment?: boolean;
    isSupervised?: boolean;
  }
): boolean {
  // Check exact permission first
  if (hasPermission(userRole, resource, action)) {
    return true;
  }

  // Check scoped permissions
  if (context?.isOwn && hasPermission(userRole, resource, action, 'own')) {
    return true;
  }

  if (context?.isDepartment && hasPermission(userRole, resource, action, 'department')) {
    return true;
  }

  if (context?.isSupervised && hasPermission(userRole, resource, action, 'supervised')) {
    return true;
  }

  return false;
}

export function getRequiredRole(resource: Resource, action: Action): UserRole[] {
  const requiredRoles: UserRole[] = [];
  
  Object.entries(ROLE_PERMISSIONS).forEach(([role, permissions]) => {
    const permission = `${resource}:${action}`;
    if (permissions.some(p => p.startsWith(permission))) {
      requiredRoles.push(role as UserRole);
    }
  });

  return requiredRoles;
}

export function canApproveContract(userRole: UserRole): boolean {
  return hasPermission(userRole, Resource.CONTRACTS, Action.APPROVE);
}

export function canCertifyHours(userRole: UserRole): boolean {
  return hasPermission(userRole, Resource.HOURS, Action.CERTIFY);
}

export function canProcessPayments(userRole: UserRole): boolean {
  return userRole === UserRole.FINANCE_OFFICER || userRole === UserRole.SYSTEM_ADMIN;
}

export function canManageBudgets(userRole: UserRole): boolean {
  return [UserRole.RAF, UserRole.FINANCE_OFFICER, UserRole.SYSTEM_ADMIN].includes(userRole);
}

export function canManageUsers(userRole: UserRole): boolean {
  return [UserRole.HR_MANAGER, UserRole.SYSTEM_ADMIN].includes(userRole);
}