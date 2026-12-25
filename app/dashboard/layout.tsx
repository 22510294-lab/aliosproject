import Link from "next/link";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="flex justify-center gap-6 bg-blue-600 p-4 text-white">
        <Link href="/">Home</Link>
        <Link href="/dashboard">My Grades</Link>
        <Link href="/dashboard/add">Add Course</Link>
      </nav>
      {children}
    </div>
  );
}