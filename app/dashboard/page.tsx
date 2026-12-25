import Link from "next/link";
import { connection } from "next/server";
import { revalidatePath } from "next/cache";
import { Suspense } from "react";
import { sql } from "../lib/db";

async function deleteCourse(formData: FormData) {
  "use server";
  const id = Number(formData.get("id"));
  await sql`DELETE FROM grades WHERE id = ${id}`;
  revalidatePath("/dashboard");
}

async function Grades() {
  await connection();
  const grades = await sql`SELECT * FROM grades ORDER BY id`;
  const total = grades.reduce((sum, g) => sum + g.mark, 0);
  const average = grades.length ? total / grades.length : 0;

  return (
    <>
      <ul>
        {grades.map((g) => (
          <li key={g.id} className="flex items-center justify-between gap-3 border-b py-2">
            <span className="flex-1">{g.course}</span>
            <span>{g.mark}</span>
            <Link href={`/dashboard/edit/${g.id}`} className="text-blue-400">Edit</Link>
            <form action={deleteCourse}>
              <input type="hidden" name="id" value={g.id} />
              <button type="submit" className="text-red-500">Delete</button>
            </form>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xl font-bold">Average: {average.toFixed(1)}</p>
    </>
  );
}

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-md p-6">
      <h1 className="mb-4 text-3xl font-bold">My Grades</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <Grades />
      </Suspense>
    </main>
  );
}