'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Loading from '../../../../components/Loading';
import { useStudents, type SkillResponse } from '../../../../context/StudentsContext';

export default function SkillPage() {
  const { id, skillId } = useParams<{ id: string; skillId: string }>();
  const { getSkill } = useStudents();
  const [data, setData] = useState<SkillResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getSkill(id, skillId).then((res) => {
      setData(res);
      setLoading(false);
    });
  }, [id, skillId, getSkill]);

  return (
    <main className="p-8">
      {loading ? (
        <Loading />
      ) : !data ? (
        <p>Навичку не знайдено</p>
      ) : (
        <div className="w-96 rounded-xl bg-sky-100 p-6 text-black">
          <p className="text-sm">
            {data.student.firstName} {data.student.lastName}
          </p>
          <h1 className="text-2xl font-bold">{data.skill.name}</h1>
          <p>Рівень: {data.skill.level}</p>
          <p>Досвід: {data.skill.experience}</p>
          <p>{data.skill.description}</p>
        </div>
      )}
      <Link href={`/students/${id}`} className="mt-4 inline-block rounded-lg bg-blue-500 px-4 py-2 text-white">
        До профілю
      </Link>
    </main>
  );
}
