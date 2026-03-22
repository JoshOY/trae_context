import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.split(' ')[1];
  const decoded = token ? verifyToken(token) as any : null;
  
  if (!decoded) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { book_id } = await req.json();

    const result = await prisma.$transaction(async (tx) => {
      const book = await tx.book.findUnique({ where: { id: book_id } });
      
      if (!book || book.available_copies <= 0) {
        throw new Error('Book not available');
      }

      await tx.book.update({
        where: { id: book_id },
        data: { available_copies: book.available_copies - 1 }
      });

      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14); // 14 days borrowing period

      const record = await tx.borrowRecord.create({
        data: {
          user_id: decoded.userId,
          book_id,
          due_date: dueDate,
          status: 'BORROWED'
        }
      });

      return record;
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Error borrowing book' }, { status: 400 });
  }
}

export async function GET(req: Request) {
  const token = req.headers.get('authorization')?.split(' ')[1];
  const decoded = token ? verifyToken(token) as any : null;
  
  if (!decoded) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const records = await prisma.borrowRecord.findMany({
    where: decoded.role === 'ADMIN' ? {} : { user_id: decoded.userId },
    include: { book: true, user: { select: { username: true, email: true } } },
    orderBy: { borrow_date: 'desc' }
  });

  return NextResponse.json(records);
}
