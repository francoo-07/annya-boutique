export default function Footer() {
  return (
    //Usamos un fondo gris muy oscuro (casi negro) y letras color crema para contrastar
    <footer className="bg-gray-900 text-annya-crema py-12 px-8">
      {/* COntenedor Grid: 1 columna en móvil, 2 en pantallas grndes */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Columna 1: Informacion de la marca */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-3xl font-serif tracking-widest text-white">
            {" "}
            ANNYA{" "}
          </h3>
          <p className="text-gray-400 max-w-sm text-sm">
            Descubre nuestra nueva colección. Prendas diseñadas para resaltar tu
            estilo único con un toque boho-chic.
          </p>
          <div className="pt-4">
            {/* Un pequeño easter egg con tu ubicación actual */}
            <p className="text-gray-400 text-sm">
              📍 El Pueblito, Querétaro, México
            </p>
            <p className="text-gray-400 text-sm mt-2">📱 +52 (442) 000-0000</p>
          </div>
        </div>
        {/* Columna 2: Formulario de Contacto Rápido */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xl font-medium text-white mb-2">
            Contacto Rápido
          </h4>
          {/* Inputs del formulario */}
          <input
            type="text"
            placeholder="Tu Nombre"
            className="p-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-annya-rosa transition-colors"
          />
          <textarea
            placeholder="¿En qué podemos ayudar?"
            rows="3"
            className="p-3 rounded-md bg-gray-800 border border-gray-700 text-white focus:online-none focus:border-annya-rosa transtion-colors resize-none"
          />

          <button className="bg-annya-rosa text-white font-medium py-3 rounded-md hover:bg-annya-azul transition-colors duration-300 shadow-md cursor-pointer mt-2">
            Enviar Mensaje
          </button>
        </div>
      </div>
      {/* Derechos de autor */}
      <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        © 2026 Annya Boutique. Diseñado por un futuro Ingeniero de Software.
      </div>
    </footer>
  );
}
