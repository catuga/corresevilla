import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">404</h1>
        <p className="text-gray-600 mb-6">Página no encontrada</p>
        <Link
          href="/"
          className="text-orange-600 hover:text-orange-700 underline"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
