import type { NextRequest } from 'next/server';
import { students } from '../../../../../data/students';

export async function GET(_req: NextRequest, ctx: RouteContext<'/api/students/[id]/skills/[skillId]'>) {
  const { id, skillId } = await ctx.params;
  const student = students.find((s) => s.id === Number(id));
  const skill = student?.skills.find((s) => s.id === Number(skillId));

  if (!student || !skill) {
    return Response.json({ message: 'Навичку не знайдено' }, { status: 404 });
  }

  return Response.json({
    student: { id: student.id, firstName: student.firstName, lastName: student.lastName },
    skill,
  });
}
