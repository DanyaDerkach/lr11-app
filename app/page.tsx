import Link from 'next/link';

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="mb-4 text-2xl font-bold">Лабораторна робота 11</h1>
      <Link href="/student" className="rounded-lg bg-blue-500 px-4 py-2 text-white">
        Список здобувачів
      </Link>
    </main>
  );
}
