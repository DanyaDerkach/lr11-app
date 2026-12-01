'use client';

import Student from '../components/Student';
import Loading from '../components/Loading';
import { useStudents } from '../context/StudentsContext';

export default function StudentsPage() {
  const { students, loading } = useStudents();

  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-bold">Список здобувачів</h1>
      {loading ? (
        <Loading />
      ) : (
        <div className="flex flex-wrap gap-4">
          {students.map((student) => (
            <Student key={student.id} student={student} />
          ))}
        </div>
      )}
    </main>
  );
}
