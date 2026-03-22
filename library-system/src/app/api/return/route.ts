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
    const { record_id } = await req.json();

    const result = await prisma.$transaction(async (tx) => {
      const record = await tx.borrowRecord.findUnique({ where: { id: record_id } });
      
      if (!record || record.status === 'RETURNED') {
        throw new Error('Invalid record or already returned');
      }

      // Check if user owns the record or is admin
      if (record.user_id !== decoded.userId && decoded.role !== 'ADMIN') {
        throw new Error('Unauthorized to return this book');
      }

      const returnDate = new Date();
      let fine = 0;
      if (returnDate > record.due_date) {
        const diffTime = Math.abs(returnDate.getTime() - record.due_date.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        fine = diffDays * 1.5; // $1.5 per overdue day
      }

      const updatedRecord = await tx.borrowRecord.update({
        where: { id: record_id },
        data: {
          status: fine > 0 ? 'OVERDUE_RETURNED' : 'RETURNED',
          return_date: returnDate,
          fine_amount: fine
        }
      });

      await tx.book.update({
        where: { id: record.book_id },
        data: { available_copies: { increment: 1 } }
      });

      return updatedRecord;
    });

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Error returning book' }, { status: 400 });
  }
}
