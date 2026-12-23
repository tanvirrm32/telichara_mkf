import Link from "next/link";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { adminLogout } from "@/lib/admin-actions";


export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const path = (await headers()).get("x-pathname") ?? "";
  const user = await currentUser();
  const isLogin = path.startsWith("/admin/login");
  if (!user && !isLogin) redirect("/admin/login");
  if (!user) return <>{children}</>;

  const links = [
    { href: "/admin", label: "ড্যাশবোর্ড" },
    { href: "/admin/activities", label: "প্রকল্পসমূহ" },
    { href: "/admin/blog", label: "ব্লগ" },
    { href: "/admin/gallery", label: "গ্যালারি" },
    { href: "/admin/notices", label: "নোটিশ বোর্ড" },
    { href: "/admin/fund", label: "তহবিলের হিসাব" },
    { href: "/admin/donations", label: "অনুদান" },
    { href: "/admin/volunteers", label: "স্বেচ্ছাসেবক" },
    { href: "/admin/messages", label: "বার্তা" },
    { href: "/admin/subscribers", label: "নিউজলেটার সদস্য" },
    { href: "/admin/report", label: "রিপোর্ট" },
    ...(user.role === "ADMIN"
      ? [
          { href: "/admin/texts", label: "ওয়েবসাইটের লেখা" },
          { href: "/admin/texts", label: "ওয়েবসাইটের লেখা" },
          { href: "/admin/users", label: "ব্যবহারকারী" },
          { href: "/admin/settings", label: "সেটিংস" },
        ]
      : []),
  ];

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row">
      <aside className="shrink-0 lg:w-60">
        <div className="rounded-3xl bg-deep p-5 text-cream">
          <p className="font-extrabold">{user.name}</p>
          <p className="text-sm text-cream/70">{user.email}</p>
          <span className="mt-2 inline-block rounded-full bg-lime px-3 py-0.5 text-xs font-extrabold text-deep-2">
            {user.role}
          </span>
          <nav className="mt-5 flex flex-wrap gap-1.5 lg:flex-col">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl px-4 py-2.5 font-semibold hover:bg-white/10 transition">
                {l.label}
              </Link>
            ))}
          </nav>
          <form action={adminLogout} className="mt-5">
            <button className="w-full rounded-xl bg-white/10 px-4 py-2.5 font-bold hover:bg-red-500/80 transition">
              লগআউট
            </button>
          </form>
          <Link href="/" className="mt-3 block text-center text-sm text-cream/70 hover:text-lime">
            ← ওয়েবসাইট দেখুন
          </Link>
        </div>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
