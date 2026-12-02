import Link from "next/link"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { logoutAction } from "@/actions/auth"

export default async function DashboardPage() {
  const sessionCookie = (await cookies()).get("praktikum_session")
  if (!sessionCookie) redirect("/login")

  let user: { name: string }
  try {
    user = JSON.parse(sessionCookie.value) as { name: string }
  } catch {
    redirect("/login")
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-6">
          <div><p className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">HALAMAN TERPROTEKSI</p><h1 className="text-2xl font-bold text-slate-800">Selamat datang, {user.name}</h1></div>
          <form action={logoutAction}><button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">Logout</button></form>
        </div>
        <Link href="/dashboard/profile" className="font-semibold text-blue-600 hover:underline">Lihat Profil Saya →</Link>
      </section>
    </main>
  )
}
