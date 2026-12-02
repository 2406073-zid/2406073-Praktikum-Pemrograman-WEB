import { cookies } from "next/headers"
import { redirect } from "next/navigation"

type Session = { id: number; name: string; nim?: string | null; email: string; role: string }

export default async function ProfilePage() {
  const sessionCookie = (await cookies()).get("praktikum_session")
  if (!sessionCookie) redirect("/login")

  let user: Session
  try {
    user = JSON.parse(sessionCookie.value) as Session
  } catch {
    redirect("/login")
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <p className="mb-2 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-700">PROFIL PENGGUNA</p>
        <h1 className="mb-6 text-2xl font-bold text-slate-800">Profil Saya</h1>
        <dl className="space-y-4 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm text-slate-700">
          <div><dt className="font-semibold">Nama Lengkap</dt><dd>{user.name}</dd></div>
          <div><dt className="font-semibold">NIM</dt><dd>{user.nim || "Belum diisi"}</dd></div>
          <div><dt className="font-semibold">Email</dt><dd>{user.email}</dd></div>
          <div><dt className="font-semibold">Hak Akses</dt><dd>{user.role}</dd></div>
        </dl>
      </section>
    </main>
  )
}
