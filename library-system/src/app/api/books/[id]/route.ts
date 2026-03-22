import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const book = await prisma.book.findUnique({ where: { id: Number(resolvedParams.id) } });
  if (!book) return NextResponse.json({ error: 'Book not found' }, { status: 404 });
  return NextResponse.json(book);
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const token = req.headers.get('authorization')?.split(' ')[1];
  const decoded = token ? verifyToken(token) as any : null;
  
  if (!decoded || decoded.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    const data = await req.json();
    const book = await prisma.book.update({
      where: { id: Number(resolvedParams.id) },
      data
    });
    return NextResponse.json(book);
  } catch (error) {
    return NextResponse.json({ error: 'Error updating book' }, { status: 400 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const token = req.headers.get('authorization')?.split(' ')[1];
  const decoded = token ? verifyToken(token) as any : null;
  
  if (!decoded || decoded.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  }

  try {
    await prisma.book.delete({ where: { id: Number(resolvedParams.id) } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Error deleting book' }, { status: 400 });
  }
}
