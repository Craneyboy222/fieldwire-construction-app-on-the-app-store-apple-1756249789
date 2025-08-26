/* User seed data */
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function seedUsers() {
    await prisma.user.createMany({
        data: [
            { name: 'Admin User', email: 'admin@example.com', role: 'admin', password_hash: 'hashed_password_1' },
            { name: 'Manager User', email: 'manager@example.com', role: 'manager', password_hash: 'hashed_password_2' },
            { name: 'Contributor User', email: 'contributor@example.com', role: 'contributor', password_hash: 'hashed_password_3' }
        ]
    });
    console.log('Users seeded');
}