"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROLE_PERMISSIONS = void 0;
exports.hasPermission = hasPermission;
exports.canAccessResource = canAccessResource;
exports.getRequiredRole = getRequiredRole;
exports.canApproveContract = canApproveContract;
exports.canCertifyHours = canCertifyHours;
exports.canProcessPayments = canProcessPayments;
exports.canManageBudgets = canManageBudgets;
exports.canManageUsers = canManageUsers;
const auth_types_1 = require("../types/auth.types");
// Permission mapping for each role
exports.ROLE_PERMISSIONS = {
    [auth_types_1.UserRole.STUDENT]: [
        'students:read:own',
        'contracts:read:own',
        'hours:create:own',
        'hours:read:own',
        'hours:update:own',
        'payments:read:own',
        'documents:create:own',
        'documents:read:own'
    ],
    [auth_types_1.UserRole.HR_MANAGER]: [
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
    [auth_types_1.UserRole.DEPARTMENT_MANAGER]: [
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
    [auth_types_1.UserRole.RAF]: [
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
    [auth_types_1.UserRole.FINANCE_OFFICER]: [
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
    [auth_types_1.UserRole.SYSTEM_ADMIN]: [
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
    [auth_types_1.UserRole.SUPERVISOR]: [
        'students:read:supervised',
        'contracts:read:supervised',
        'hours:read:supervised',
        'hours:validate:supervised',
        'reports:read:supervised'
    ]
};
function hasPermission(userRole, resource, action, scope) {
    const permissions = exports.ROLE_PERMISSIONS[userRole];
    const permission = scope ? `${resource}:${action}:${scope}` : `${resource}:${action}`;
    return permissions.includes(permission) || permissions.includes(`${resource}:${action}`);
}
function canAccessResource(userRole, resource, action, context) {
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
function getRequiredRole(resource, action) {
    const requiredRoles = [];
    Object.entries(exports.ROLE_PERMISSIONS).forEach(([role, permissions]) => {
        const permission = `${resource}:${action}`;
        if (permissions.some(p => p.startsWith(permission))) {
            requiredRoles.push(role);
        }
    });
    return requiredRoles;
}
function canApproveContract(userRole) {
    return hasPermission(userRole, auth_types_1.Resource.CONTRACTS, auth_types_1.Action.APPROVE);
}
function canCertifyHours(userRole) {
    return hasPermission(userRole, auth_types_1.Resource.HOURS, auth_types_1.Action.CERTIFY);
}
function canProcessPayments(userRole) {
    return userRole === auth_types_1.UserRole.FINANCE_OFFICER || userRole === auth_types_1.UserRole.SYSTEM_ADMIN;
}
function canManageBudgets(userRole) {
    return [auth_types_1.UserRole.RAF, auth_types_1.UserRole.FINANCE_OFFICER, auth_types_1.UserRole.SYSTEM_ADMIN].includes(userRole);
}
function canManageUsers(userRole) {
    return [auth_types_1.UserRole.HR_MANAGER, auth_types_1.UserRole.SYSTEM_ADMIN].includes(userRole);
}
//# sourceMappingURL=permissions.js.map