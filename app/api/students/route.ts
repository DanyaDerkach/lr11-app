import { students } from '../../data/students';

export async function GET() {
  const list = students.map(({ id, firstName, lastName, specialty, course }) => ({
    id,
    firstName,
    lastName,
    specialty,
    course,
  }));
  return Response.json(list);
}
