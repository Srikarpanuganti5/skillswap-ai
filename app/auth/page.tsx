import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { Navbar } from "@/components/Navbar";
import { getCurrentUser } from "@/lib/auth";

export default async function AuthPage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <>
      <Navbar />
      <main className="flex min-h-[calc(100vh-66px)] items-center justify-center px-4 py-12">
        <AuthForm />
      </main>
    </>
  );
}
