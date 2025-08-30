import { prisma } from '../config/database';
import { CustomError } from '../middleware/errorHandler';
import { Tenant, TenantSettings } from '@contract-manager/shared';

export class TenantService {
  async createTenant(data: {
    name: string;
    domain: string;
    settings?: Partial<TenantSettings>;
  }): Promise<Tenant> {
    // Check if domain already exists
    const existingTenant = await prisma.tenant.findUnique({
      where: { domain: data.domain }
    });

    if (existingTenant) {
      throw new CustomError('Tenant with this domain already exists', 409);
    }

    const defaultSettings: TenantSettings = {
      maxMonthlyHours: 67,
      advancePaymentPercentage: 50,
      paymentCycle: 'MONTHLY',
      requireDocumentValidation: true,
      autoApproveContracts: false,
      integrations: {}
    };

    const tenant = await prisma.tenant.create({
      data: {
        name: data.name,
        domain: data.domain,
        settings: {
          ...defaultSettings,
          ...data.settings
        }
      }
    });

    return {
      id: tenant.id,
      name: tenant.name,
      domain: tenant.domain,
      isActive: tenant.isActive,
      settings: tenant.settings as TenantSettings,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt
    };
  }

  async getTenant(tenantId: string): Promise<Tenant> {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId }
    });

    if (!tenant) {
      throw new CustomError('Tenant not found', 404);
    }

    return {
      id: tenant.id,
      name: tenant.name,
      domain: tenant.domain,
      isActive: tenant.isActive,
      settings: tenant.settings as TenantSettings,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt
    };
  }

  async getTenantByDomain(domain: string): Promise<Tenant> {
    const tenant = await prisma.tenant.findUnique({
      where: { domain }
    });

    if (!tenant) {
      throw new CustomError('Tenant not found', 404);
    }

    return {
      id: tenant.id,
      name: tenant.name,
      domain: tenant.domain,
      isActive: tenant.isActive,
      settings: tenant.settings as TenantSettings,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt
    };
  }

  async updateTenant(tenantId: string, data: {
    name?: string;
    isActive?: boolean;
    settings?: Partial<TenantSettings>;
  }): Promise<Tenant> {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId }
    });

    if (!tenant) {
      throw new CustomError('Tenant not found', 404);
    }

    const updatedSettings = data.settings ? {
      ...(tenant.settings as TenantSettings),
      ...data.settings
    } : tenant.settings;

    const updatedTenant = await prisma.tenant.update({
      where: { id: tenantId },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
        settings: updatedSettings
      }
    });

    return {
      id: updatedTenant.id,
      name: updatedTenant.name,
      domain: updatedTenant.domain,
      isActive: updatedTenant.isActive,
      settings: updatedTenant.settings as TenantSettings,
      createdAt: updatedTenant.createdAt,
      updatedAt: updatedTenant.updatedAt
    };
  }

  async listTenants(): Promise<Tenant[]> {
    const tenants = await prisma.tenant.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return tenants.map(tenant => ({
      id: tenant.id,
      name: tenant.name,
      domain: tenant.domain,
      isActive: tenant.isActive,
      settings: tenant.settings as TenantSettings,
      createdAt: tenant.createdAt,
      updatedAt: tenant.updatedAt
    }));
  }

  async deleteTenant(tenantId: string): Promise<void> {
    const tenant = await prisma.tenant.findUnique({
      where: { id: tenantId }
    });

    if (!tenant) {
      throw new CustomError('Tenant not found', 404);
    }

    // Check if tenant has active users
    const activeUsers = await prisma.user.count({
      where: {
        tenantId,
        isActive: true
      }
    });

    if (activeUsers > 0) {
      throw new CustomError('Cannot delete tenant with active users', 400);
    }

    await prisma.tenant.delete({
      where: { id: tenantId }
    });
  }
}