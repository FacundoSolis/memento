export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Página no encontrada</h2>
        <p className="text-gray-600 mb-8">
          La página que buscas no existe o ha sido movida.
        </p>
        <a
          href="/"
          className="inline-block bg-primary-default hover:bg-secondary-default text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300"
        >
          Volver al inicio
        </a>
      </div>
    </div>
  );
}