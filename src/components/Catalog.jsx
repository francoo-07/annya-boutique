export default function Catalog() {
  /* 1. Los datos que estoy utilizando (Simulados) */
  //creo un array con 3 productos
  const products = [
    {
      id: 1,
      name: "vestido oro",
      price: "$1,500",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 2,
      name: "blusa azul",
      price: "$800",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80",
    },
    {
      id: 3,
      name: "falda roja",
      price: "$1,200",
      image:
        "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=500&q=80",
    },
  ];
  return (
    //Estructura y estilos del catgalogo
    <section className="py-20 px-8 bg-annya-crema ">
      <h2 className="text-3xl font-serif text-center text-gray-800 mb-12">
        Nuestra coleccíón
      </h2>
      {/* El contenedor GRIL: 1 columna en celulares, 3 en computadoras (md) */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* AQUI UTILIZARE MAP PARA RECORRER EL ARRAY DE PRODUCTOS */}
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-lg shadown-md overflow-hidden hover:shadow-lg transition-shadown duration-300"
          >
            {/* Imagen del producto */}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-cover"
            />

            {/*Información del producto */}
            <div className="p-6 text-center">
              <h3 className="font-sans font-medium text-lg text-gray-800">
                {product.name}{" "}
              </h3>
              <p className="text-annya-rosa font-bold mt-2">
                {" "}
                {product.price}{" "}
              </p>

              {/* Botón secundario: En lugar de fondo sólido, usamos un borde (border-2) */}
              <button className="mt-4 w-full border-annya-azul text-annya-azul px-4 py-2 rounded-full hover:bg-annya-azul hover:text-white transition-clors duration-300 cursor-pointer">
                ver detalles
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
