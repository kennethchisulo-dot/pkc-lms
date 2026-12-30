import { PrismaClient } from '@prisma/client';
import * as argon2 from 'argon2';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database seeding...');

  // Seed default permissions
  const permissions = [
    // Auth
    { code: 'auth.login', name: 'Login', resource: 'auth', action: 'login' },
    {
      code: 'auth.logout',
      name: 'Logout',
      resource: 'auth',
      action: 'logout',
    },
    {
      code: 'auth.refresh_token',
      name: 'Refresh Token',
      resource: 'auth',
      action: 'refresh_token',
    },

    // Users
    {
      code: 'users.create',
      name: 'Create User',
      resource: 'users',
      action: 'create',
    },
    {
      code: 'users.read',
      name: 'Read User',
      resource: 'users',
      action: 'read',
    },
    {
      code: 'users.update',
      name: 'Update User',
      resource: 'users',
      action: 'update',
    },
    {
      code: 'users.delete',
      name: 'Delete User',
      resource: 'users',
      action: 'delete',
    },
    {
      code: 'users.list',
      name: 'List Users',
      resource: 'users',
      action: 'list',
    },

    // Roles
    {
      code: 'roles.create',
      name: 'Create Role',
      resource: 'roles',
      action: 'create',
    },
    {
      code: 'roles.read',
      name: 'Read Role',
      resource: 'roles',
      action: 'read',
    },
    {
      code: 'roles.update',
      name: 'Update Role',
      resource: 'roles',
      action: 'update',
    },
    {
      code: 'roles.delete',
      name: 'Delete Role',
      resource: 'roles',
      action: 'delete',
    },
    {
      code: 'roles.list',
      name: 'List Roles',
      resource: 'roles',
      action: 'list',
    },
  ];

  console.log('Creating permissions...');
  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { code: permission.code },
      update: {},
      create: {
        ...permission,
        isSystem: true,
      },
    });
  }

  // Seed default roles
  const managingPartnerRole = await prisma.role.upsert({
    where: { code: 'managing_partner' },
    update: {},
    create: {
      code: 'managing_partner',
      name: 'Managing Partner',
      description: 'Full administrative access to the firm',
      level: 1,
      isSystem: true,
    },
  });

  const associateRole = await prisma.role.upsert({
    where: { code: 'associate' },
    update: {},
    create: {
      code: 'associate',
      name: 'Associate',
      description: 'Access to assigned matters and billing',
      level: 3,
      isSystem: true,
    },
  });

  console.log('Assigning permissions to roles...');

  // Assign all permissions to managing partner
  for (const permission of permissions) {
    const perm = await prisma.permission.findUnique({
      where: { code: permission.code },
    });

    if (perm) {
      await prisma.rolePermission.upsert({
        where: { roleId_permissionId: { roleId: managingPartnerRole.id, permissionId: perm.id } },
        update: {},
        create: { roleId: managingPartnerRole.id, permissionId: perm.id },
      });
    }
  }

  // Create default admin user
  const adminPasswordHash = await argon2.hash('Admin@1234');

  console.log('Creating default admin user...');
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@pkclegalpractitioners.com' },
    update: {},
    create: {
      email: 'admin@pkclegalpractitioners.com',
      username: 'admin',
      firstName: 'System',
      lastName: 'Administrator',
      passwordHash: adminPasswordHash,
      passwordSalt: '', // Argon2 handles salt
      isActive: true,
      mustChangePassword: true,
    },
  });

  // Assign managing partner role to admin user
  await prisma.userRole.upsert({
    where: { userId_roleId: { userId: adminUser.id, roleId: managingPartnerRole.id } },
    update: {},
    create: {
      userId: adminUser.id,
      roleId: managingPartnerRole.id,
    },
  });

  console.log('✅ Database seeding completed successfully!');
  console.log(`\nDefault admin user created:`);
  console.log(`  Email: ${adminUser.email}`);
  console.log(`  Password: Admin@1234`);
  console.log(`  ⚠️ Change this password immediately in production!`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Seeding failed:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
