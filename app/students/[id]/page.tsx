'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Loading from '../../components/Loading';
import { useStudents } from '../../context/StudentsContext';
import type { StudentType } from '../../types/StudentType';

export default function StudentPage() {
  const { id } = useParams<{ id: string }>();
  const { getStudent } = useStudents();
  const [student, setStudent] = useState<StudentType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getStudent(id).then((data) => {
      setStudent(data);
      setLoading(false);
    });
  }, [id, getStudent]);

  return (
    <main className="p-8">
      {loading ? (
        <Loading />
      ) : !student ? (
        <p>Здобувача не знайдено</p>
      ) : (
        <div className="w-96 rounded-xl bg-sky-100 p-6 text-black">
          <h1 className="text-2xl font-bold">
            {student.firstName} {student.lastName}
          </h1>
          <p>{student.specialty}</p>
          <p className="mb-4">{student.course} курс</p>
          <h2 className="mb-2 font-semibold">Навички:</h2>
          <ul className="flex flex-col gap-2">
            {student.skills.map((skill) => (
              <li key={skill.id}>
                <Link
                  href={`/students/${student.id}/skills/${skill.id}`}
                  className="block rounded-lg bg-blue-500 px-4 py-2 text-white"
                >
                  {skill.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Link href="/student" className="mt-4 inline-block rounded-lg bg-blue-500 px-4 py-2 text-white">
        До списку
      </Link>
    </main>
  );
}
