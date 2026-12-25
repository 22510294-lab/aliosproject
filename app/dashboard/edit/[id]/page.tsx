import { redirect } from "next/navigation";
import { Suspense } from "react";
import { sql } from "../../../lib/db";

async function updateCourse(formData: FormData) {
  "use server";
  const id = Number(formData.get("id"));
  const mark = Number(formData.get("mark"));
  await sql`UPDATE grades SET mark = ${mark} WHERE id = ${id}`;
  redirect("/dashboard");
}

async function EditForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [grade] = await sql`SELECT * FROM grades WHERE id = ${Number(id)}`;

  return (
    <form action={updateCourse} className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <h1 className="text-3xl font-bold">Edit {grade.course}</h1>
      <input type="hidden" name="id" value={grade.id} />
      <input name="mark" type="number" min="0" max="100" defaultValue={grade.mark} required className="rounded border p-2" />
      <button type="submit" className="rounded-lg bg-blue-600 py-2 text-white">Update</button>
    </form>
  );
}

export default function EditPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-6 text-center">Loading...</p>}>
      <EditForm params={params} />
    </Suspense>
  );
}