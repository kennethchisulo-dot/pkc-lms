const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  try {
    // Generate salt and hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('Admin@1234', salt);

    // Create the user
    const user = await prisma.user.create({
      data: {
        email: 'admin@pkclegalpractitioners.com',
        username: 'admin',
        firstName: 'Admin',
        lastName: 'User',
        passwordHash: hashedPassword,
        passwordSalt: salt,
        isActive: true,
        mustChangePassword: false,
      },
    });

    console.log('✅ User created:', user.email);
  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();
