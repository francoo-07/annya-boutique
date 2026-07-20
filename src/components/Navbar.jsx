import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    /* bg-annya-crema pinta el fondo. flex y justify-between empujan el logo a la izquierda y el menú a la derecha */
    <nav className="bg-annya-crema py-4 px-8 flex justify-between items-center shadow-sm">
      {/* Hacemos la letra grande (text-2xl) y con fuente elegante (font-serif) */}
      <div className="text-2xl font-serif font-bold tracking-widest text-gray-800">
        <Link to="/">Annya Boutique</Link>
      </div>

      {/* flex coloca los enlaces uno al lado del otro, space-x-8 los separa */}
      <ul className="flex space-x-8 text-sm font-medium text-gray-600">
        {/* hover:text-annya-rosa hace que el texto cambie al color de tu etiqueta al pasar el ratón */}
        <li className="cursor-pointer hover:text-annya-rosa transition-colors duration-300">
          <Link to="/">INICIO </Link>
        </li>
        <li className="cursor-pointer hover:text-annya-rosa transition-colors duration-300">
          <Link to="/">CATALOGO</Link>
        </li>
        <li className="cursor-pointer hover:text-annya-rosa transition-colors duration-300">
          <Link to="/login">INICIAR SESIÓN</Link>
        </li>
      </ul>
    </nav>
  );
}
