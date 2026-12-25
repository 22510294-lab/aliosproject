import { sql } from "../lib/db";

export async function GET() {
  await sql`
    CREATE TABLE IF NOT EXISTS grades (
      id SERIAL PRIMARY KEY,
      course TEXT NOT NULL,
      mark INT NOT NULL
    )
  `;

  await sql`
    INSERT INTO grades (course, mark)
    SELECT 'Web', 85
    WHERE NOT EXISTS (SELECT 1 FROM grades)
  `;

  return Response.json({ message: "Table is ready" });
}