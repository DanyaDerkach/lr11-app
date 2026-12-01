import Link from 'next/link';
import type { StudentShort } from '../context/StudentsContext';

export default function Student({ student }: { student: StudentShort }) {
  return (
    <div className="flex h-44 w-56 flex-col items-center justify-between rounded-xl bg-sky-100 p-4 text-center text-black shadow">
      <h3 className="font-semibold">
        {student.firstName} {student.lastName}
      </h3>
      <p>{student.specialty}</p>
      <p className="text-sm">{student.course} курс</p>
      <Link href={`/students/${student.id}`} className="rounded-lg bg-blue-500 px-5 py-2 text-white">
        Профіль
      </Link>
    </div>
  );
}
