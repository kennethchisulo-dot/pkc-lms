const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  const users = [
    { email: 'lawyer1@pkclegalpractitioners.com', username: 'lawyer1', firstName: 'John', lastName: 'Smith' },
    { email: 'lawyer2@pkclegalpractitioners.com', username: 'lawyer2', firstName: 'Sarah', lastName: 'Johnson' },
    { email: 'paralegal@pkclegalpractitioners.com', username: 'paralegal', firstName: 'Mike', lastName: 'Brown' },
    { email: 'admin2@pkclegalpractitioners.com', username: 'admin2', firstName: 'Admin', lastName: 'User2' },
  ];

  for (const user of users) {
    try {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('Test@1234', salt);

      await prisma.user.create({
        data: {
          ...user,
          passwordHash,
          passwordSalt: salt,
          isActive: true,
          mustChangePassword: false,
        },
      });
      console.log(`✅ Created: ${user.email}`);
    } catch (error) {
      console.log(`⚠️  ${user.email}: ${error.message}`);
    }
  }

  await prisma.$disconnect();
}

main();
