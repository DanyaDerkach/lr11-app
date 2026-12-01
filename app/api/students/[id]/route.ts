import type { NextRequest } from 'next/server';
import { students } from '../../../data/students';

export async function GET(_req: NextRequest, ctx: RouteContext<'/api/students/[id]'>) {
  const { id } = await ctx.params;
  const student = students.find((s) => s.id === Number(id));

  if (!student) {
    return Response.json({ message: 'Здобувача не знайдено' }, { status: 404 });
  }

  return Response.json(student);
}
