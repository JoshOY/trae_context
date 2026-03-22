import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const password_hash = await bcrypt.hash('admin123', 10);
  
  await prisma.user.upsert({
    where: { email: 'admin@library.com' },
    update: {},
    create: {
      username: 'admin',
      email: 'admin@library.com',
      password_hash,
      role: 'ADMIN'
    }
  });

  const books = [
    { isbn: '978-0132350884', title: 'Clean Code', author: 'Robert C. Martin', category: 'Software Engineering', total_copies: 5, available_copies: 5 },
    { isbn: '978-0201633610', title: 'Design Patterns', author: 'Erich Gamma', category: 'Software Engineering', total_copies: 3, available_copies: 3 },
    { isbn: '978-1449331818', title: 'Learning JavaScript Design Patterns', author: 'Addy Osmani', category: 'Web Development', total_copies: 2, available_copies: 2 }
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { isbn: book.isbn },
      update: {},
      create: book
    });
  }
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
