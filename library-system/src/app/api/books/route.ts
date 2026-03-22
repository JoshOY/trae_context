import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get('search') || '';

  const books = await prisma.book.findMany({
    where: {
      OR: [
        { title: { contains: search } },
        { author: { contains: search } },
        { category: { contains: search } }
      ]
    }
  });
  return NextResponse.json(books);
}

export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.split(' ')[1];
  const decoded = token ? verifyToken(token) as any : null;
  
  if (!decoded || decoded.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const data = await req.json();
    const book = await prisma.book.create({
      data: {
        isbn: data.isbn,
        title: data.title,
        author: data.author,
        category: data.category,
        total_copies: data.total_copies,
        available_copies: data.total_copies
      }
    });
    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json({ error: 'Error creating book' }, { status: 400 });
  }
}
