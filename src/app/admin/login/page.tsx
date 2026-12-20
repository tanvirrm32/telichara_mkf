import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { adminLogin } from "@/lib/admin-actions";
import AdminForm from "@/components/AdminForm";

export const metadata: Metadata = { title: "অ্যাডমিন লগইন | Admin Login" };

export default async function AdminLoginPage() {
  if (await currentUser()) redirect("/admin");
  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <div className="rounded-[2rem] bg-white p-8 shadow-xl shadow-deep/10">
        <Image src="/logo.png" alt="" width={84} height={84} className="mx-auto rounded-full" />
        <h1 className="mt-4 text-center text-2xl font-extrabold text-deep">অ্যাডমিন লগইন</h1>
        <p className="mb-6 text-center text-slate-500">Admin Login</p>
        <AdminForm
          action={adminLogin}
          submitLabel="লগইন করুন / Login"
          fields={[
            { name: "email", label: "ইমেইল / Email", type: "email", required: true },
            { name: "password", label: "পাসওয়ার্ড / Password", type: "password", required: true },
          ]}
        />
      </div>
    </section>
  );
}
