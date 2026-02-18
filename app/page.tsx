export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-4">¡Hola, soy Ximena!</h1>
      <p className="text-xl text-blue-400 mb-8">Licenciada en Ciencias Computacionales | Desarrolladora Junior </p>
      
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg border border-gray-700">
        <h2 className="text-2xl font-semibold mb-2">Mis Proyectos</h2>
        <ul className="list-disc ml-5">
          <li>Proyecto Computacional (App Educativa)</li>
          <li>Sistema para control y visualización de datos (Control de Medicamentos)</li>
          <li>Soporte Técnico</li>
        </ul>
      </div>

      <footer className="mt-12 text-gray-500">
        <p>Próximamente mi portafolio completo con Next.js</p>
      </footer>
    </main>
  );
}