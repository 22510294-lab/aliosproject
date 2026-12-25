import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function login(formData: FormData) {
  "use server";
  const email = formData.get("email");
  const password = formData.get("password");

  if (email !== process.env.ADMIN_EMAIL || password !== process.env.ADMIN_PASSWORD) {
    redirect("/login?error=1");
  }

  const cookieStore = await cookies();
  cookieStore.set("session", process.env.SESSION_SECRET!, { httpOnly: true });
  redirect("/dashboard");
}

async function ErrorMessage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return error ? <p className="text-red-500">Wrong email or password</p> : null;
}

export default function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <form action={login} className="flex w-72 flex-col gap-4">
        <h1 className="text-3xl font-bold">Login</h1>
        <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
        <input name="password" type="password" placeholder="Password" required className="rounded border p-2" />
        <Suspense>
          <ErrorMessage searchParams={searchParams} />
        </Suspense>
        <button type="submit" className="rounded-lg bg-blue-600 py-2 text-white">Login</button>
      </form>
    </main>
  );
}