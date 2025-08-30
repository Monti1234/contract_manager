import { UserRole, Resource, Action } from '../types/auth.types';
export declare const ROLE_PERMISSIONS: Record<UserRole, string[]>;
export declare function hasPermission(userRole: UserRole, resource: Resource, action: Action, scope?: 'own' | 'department' | 'supervised'): boolean;
export declare function canAccessResource(userRole: UserRole, resource: Resource, action: Action, context?: {
    isOwn?: boolean;
    isDepartment?: boolean;
    isSupervised?: boolean;
}): boolean;
export declare function getRequiredRole(resource: Resource, action: Action): UserRole[];
export declare function canApproveContract(userRole: UserRole): boolean;
export declare function canCertifyHours(userRole: UserRole): boolean;
export declare function canProcessPayments(userRole: UserRole): boolean;
export declare function canManageBudgets(userRole: UserRole): boolean;
export declare function canManageUsers(userRole: UserRole): boolean;
//# sourceMappingURL=permissions.d.ts.map