export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-900 text-white px-6">
      <h1 className="text-4xl font-bold">Travel Management System</h1>

      <p className="mt-4 text-lg opacity-80 text-center">
        Bienvenido. Por favor inicia sesión o crea una cuenta para continuar.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="/auth/iniciar-sesion"
          className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          Iniciar Sesión
        </a>

        <a
          href="/auth/register"
          className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 transition font-medium"
        >
          Registrarse
        </a>
      </div>
    </div>
  );
}
