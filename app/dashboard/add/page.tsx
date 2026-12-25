import { redirect } from "next/navigation";
import { sql } from "../../lib/db";
import Link from "next/link";
async function addCourse(formData: FormData) {
  "use server";
  const course = String(formData.get("course"));
  const mark = Number(formData.get("mark"));
  await sql`INSERT INTO grades (course, mark) VALUES (${course}, ${mark})`;
  redirect("/dashboard");
}

export default function AddPage() {
  return (
    
    <form action={addCourse} className="mx-auto flex max-w-md flex-col gap-4 p-6">
      <h1 className="text-3xl font-bold">Add Course</h1>
      <input name="course" placeholder="Course name" required className="rounded border p-2" />
      <input name="mark" type="number" min="0" max="100" placeholder="Mark" required className="rounded border p-2" />
      <button type="submit" className="rounded-lg bg-blue-600 py-2 text-white">
        Save
      </button>
    </form>
  );
}