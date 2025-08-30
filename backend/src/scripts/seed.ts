import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create default tenant
  const tenant = await prisma.tenant.upsert({
    where: { domain: 'localhost' },
    update: {},
    create: {
      id: uuidv4(),
      name: 'University Demo',
      domain: 'localhost',
      isActive: true,
      settings: {
        maxMonthlyHours: 67,
        advancePaymentPercentage: 50,
        paymentCycle: 'MONTHLY',
        requireDocumentValidation: true,
        autoApproveContracts: false,
        integrations: {}
      }
    }
  });

  console.log('✅ Created tenant:', tenant.name);

  // Create default permissions
  const permissions = [
    // User permissions
    { name: 'users:create', resource: 'users', action: 'create', description: 'Create users' },
    { name: 'users:read', resource: 'users', action: 'read', description: 'Read users' },
    { name: 'users:update', resource: 'users', action: 'update', description: 'Update users' },
    { name: 'users:delete', resource: 'users', action: 'delete', description: 'Delete users' },

    // Student permissions
    { name: 'students:create', resource: 'students', action: 'create', description: 'Create students' },
    { name: 'students:read', resource: 'students', action: 'read', description: 'Read students' },
    { name: 'students:update', resource: 'students', action: 'update', description: 'Update students' },
    { name: 'students:block', resource: 'students', action: 'block', description: 'Block/unblock students' },

    // Contract permissions
    { name: 'contracts:create', resource: 'contracts', action: 'create', description: 'Create contracts' },
    { name: 'contracts:read', resource: 'contracts', action: 'read', description: 'Read contracts' },
    { name: 'contracts:update', resource: 'contracts', action: 'update', description: 'Update contracts' },
    { name: 'contracts:approve', resource: 'contracts', action: 'approve', description: 'Approve contracts' },

    // Hours permissions
    { name: 'hours:create', resource: 'hours', action: 'create', description: 'Create hours entries' },
    { name: 'hours:read', resource: 'hours', action: 'read', description: 'Read hours entries' },
    { name: 'hours:update', resource: 'hours', action: 'update', description: 'Update hours entries' },
    { name: 'hours:validate', resource: 'hours', action: 'validate', description: 'Validate hours' },
    { name: 'hours:certify', resource: 'hours', action: 'certify', description: 'Certify hours' },

    // Budget permissions
    { name: 'budgets:create', resource: 'budgets', action: 'create', description: 'Create budgets' },
    { name: 'budgets:read', resource: 'budgets', action: 'read', description: 'Read budgets' },
    { name: 'budgets:update', resource: 'budgets', action: 'update', description: 'Update budgets' },
    { name: 'budgets:delete', resource: 'budgets', action: 'delete', description: 'Delete budgets' },

    // Payment permissions
    { name: 'payments:create', resource: 'payments', action: 'create', description: 'Create payments' },
    { name: 'payments:read', resource: 'payments', action: 'read', description: 'Read payments' },
    { name: 'payments:update', resource: 'payments', action: 'update', description: 'Update payments' },
    { name: 'payments:process', resource: 'payments', action: 'process', description: 'Process payments' },
    { name: 'payments:export', resource: 'payments', action: 'export', description: 'Export payments' },

    // Document permissions
    { name: 'documents:create', resource: 'documents', action: 'create', description: 'Upload documents' },
    { name: 'documents:read', resource: 'documents', action: 'read', description: 'Read documents' },
    { name: 'documents:validate', resource: 'documents', action: 'validate', description: 'Validate documents' },

    // Report permissions
    { name: 'reports:read', resource: 'reports', action: 'read', description: 'Read reports' },
    { name: 'reports:export', resource: 'reports', action: 'export', description: 'Export reports' }
  ];

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { name: permission.name },
      update: {},
      create: permission
    });
  }

  console.log('✅ Created permissions');

  // Create default admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@localhost' },
    update: {},
    create: {
      email: 'admin@localhost',
      passwordHash: adminPassword,
      firstName: 'System',
      lastName: 'Administrator',
      role: 'SYSTEM_ADMIN',
      tenantId: tenant.id,
      department: 'IT'
    }
  });

  // Assign all permissions to admin
  const allPermissions = await prisma.permission.findMany();
  for (const permission of allPermissions) {
    await prisma.userPermission.upsert({
      where: {
        userId_permissionId: {
          userId: admin.id,
          permissionId: permission.id
        }
      },
      update: {},
      create: {
        userId: admin.id,
        permissionId: permission.id
      }
    });
  }

  console.log('✅ Created admin user: admin@localhost / admin123');

  // Create HR Manager
  const hrPassword = await bcrypt.hash('hr123', 12);
  const hrManager = await prisma.user.upsert({
    where: { email: 'hr@localhost' },
    update: {},
    create: {
      email: 'hr@localhost',
      passwordHash: hrPassword,
      firstName: 'Marie',
      lastName: 'Dubois',
      role: 'HR_MANAGER',
      tenantId: tenant.id,
      department: 'HR'
    }
  });

  // Assign HR permissions
  const hrPermissions = allPermissions.filter(p => 
    ['users', 'students', 'contracts', 'documents', 'hours'].includes(p.resource)
  );
  for (const permission of hrPermissions) {
    await prisma.userPermission.upsert({
      where: {
        userId_permissionId: {
          userId: hrManager.id,
          permissionId: permission.id
        }
      },
      update: {},
      create: {
        userId: hrManager.id,
        permissionId: permission.id
      }
    });
  }

  console.log('✅ Created HR Manager: hr@localhost / hr123');

  // Create sample student
  const studentPassword = await bcrypt.hash('student123', 12);
  const studentUser = await prisma.user.upsert({
    where: { email: 'student@localhost' },
    update: {},
    create: {
      email: 'student@localhost',
      passwordHash: studentPassword,
      firstName: 'Jean',
      lastName: 'Martin',
      role: 'STUDENT',
      tenantId: tenant.id
    }
  });

  // Create student profile
  const student = await prisma.student.upsert({
    where: { userId: studentUser.id },
    update: {},
    create: {
      tenantId: tenant.id,
      userId: studentUser.id,
      studentId: 'STU2024001',
      category: 'MASTERS',
      academicYear: '2024-2025',
      program: 'Computer Science',
      yearOfStudy: 2,
      supervisor: 'Prof. Smith'
    }
  });

  // Create student dossier
  await prisma.studentDossier.upsert({
    where: { studentId: student.id },
    update: {},
    create: {
      tenantId: tenant.id,
      studentId: student.id,
      requiredDocuments: ['ID_CARD', 'STUDENT_CARD', 'BANK_DETAILS'],
      completionPercentage: 0
    }
  });

  // Assign student permissions
  const studentPermissions = allPermissions.filter(p => 
    (p.resource === 'hours' && ['create', 'read', 'update'].includes(p.action)) ||
    (p.resource === 'contracts' && p.action === 'read') ||
    (p.resource === 'payments' && p.action === 'read') ||
    (p.resource === 'documents' && ['create', 'read'].includes(p.action))
  );
  for (const permission of studentPermissions) {
    await prisma.userPermission.upsert({
      where: {
        userId_permissionId: {
          userId: studentUser.id,
          permissionId: permission.id
        }
      },
      update: {},
      create: {
        userId: studentUser.id,
        permissionId: permission.id
      }
    });
  }

  console.log('✅ Created sample student: student@localhost / student123');

  // Create sample budget
  const budget = await prisma.budget.create({
    data: {
      tenantId: tenant.id,
      name: 'Computer Science Department 2024-2025',
      code: 'CS-2024',
      academicYear: '2024-2025',
      department: 'Computer Science',
      totalAmount: 50000,
      allocatedAmount: 0,
      spentAmount: 0,
      remainingAmount: 50000,
      startDate: new Date('2024-09-01'),
      endDate: new Date('2025-08-31'),
      createdBy: admin.id
    }
  });

  // Create sample activity plan
  const activityPlan = await prisma.activityPlan.create({
    data: {
      tenantId: tenant.id,
      budgetId: budget.id,
      name: 'Teaching Assistants',
      code: 'TA-2024',
      description: 'Teaching assistant positions for CS courses',
      allocatedAmount: 20000,
      maxStudents: 10,
      hourlyRate: 15.50,
      startDate: new Date('2024-09-01'),
      endDate: new Date('2025-06-30')
    }
  });

  // Create sample activity
  await prisma.activity.create({
    data: {
      activityPlanId: activityPlan.id,
      name: 'Programming Fundamentals TA',
      description: 'Teaching assistant for programming fundamentals course',
      type: 'TEACHING',
      hourlyRate: 15.50,
      maxHoursPerStudent: 60,
      totalAllocatedHours: 200
    }
  });

  console.log('✅ Created sample budget and activity plan');

  console.log('🎉 Seed completed successfully!');
  console.log('\n📋 Login credentials:');
  console.log('Admin: admin@localhost / admin123');
  console.log('HR Manager: hr@localhost / hr123');
  console.log('Student: student@localhost / student123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });