import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">Marks</h1>
      <p>save your grades and know your average</p>
      <Link href="/login" className="rounded-lg bg-blue-600 px-6 py-2 text-white">
       Login
      </Link>
    </main>
  );
}