import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-slate-800 text-white">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-bold text-orange-400">
              CorreSevilla
            </Link>
            <span className="text-slate-400 text-sm">/ Admin</span>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <Link href="/admin" className="text-slate-300 hover:text-white">
              Carreras
            </Link>
            <Link href="/admin/nueva" className="text-slate-300 hover:text-white">
              Nueva carrera
            </Link>
            <LogoutButton />
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
    </div>
  );
}

function LogoutButton() {
  return (
    <form action="/api/admin/logout" method="POST">
      <button
        type="submit"
        className="text-slate-400 hover:text-white text-sm"
      >
        Cerrar sesión
      </button>
    </form>
  );
}
