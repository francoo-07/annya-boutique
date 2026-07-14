export default function Hero() {
  return (
    /* Contenedor principal: py-20 de  espacio vertical, flex-col apila los elementos */
    <section className="bg-white py-20 flex flex-col items-center text-center">
      {/* Titulo principal con fuente elegante (serif) */}
      <h1 className="text-4xl md:text-5xl font serif text-gray-800 mb-4 tracking-wide">
        Elegancia en cada detalle
      </h1>
      {/* Subtitulo con fuente ligera (light) y color gris */}
      <p className="text-gray-500 mb-8 max-w-xl text-lg">
        Descubre nuestra nueva coleccion. prendas para resaltar tu estilo unico
        con un toque de sofisticacion.
      </p>

      {/* Boton de accion usando los colores de la etiqueta */}
      <button className="bg-annya-rosa text-white px-8 py-3 rounded-full hover:bg-annya-azul transition-colors duration-400 shadow-md cursor-pointer">
        Explorar Coleccion
      </button>
    </section>
  );
}
