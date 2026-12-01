export default function Loading() {
  return (
    <div className="flex w-64 animate-pulse flex-col items-center gap-3 rounded-xl bg-sky-100 p-6">
      <div className="h-4 w-40 rounded bg-sky-300" />
      <div className="h-3 w-28 rounded bg-sky-200" />
      <p className="text-sm text-blue-600">Завантаження...</p>
    </div>
  );
}
