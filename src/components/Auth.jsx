//1. Importamos el "Gancho" (hook) de estado desde react

import { useState } from "react";
export default function Auth() {
  //2. La logica de estado (La memoria de componente)
  //isLogin: Es nuestra variable que dice si estamos en modo login (true) o en modo registro (false)
  //setLogin: Es la funcion que usaremos para cambiar esa variable
  const [isLogin, setLogin] = useState(true);

  //funcion para manejar el envio del formulario
  const handLeSubmit = (e) => {
    e.preventDefault(); // Evita que la pagina se recargue al enviar el formulario
    console.log("Simulando envio al blackend ...");
    console.log("Modo actual:", isLogin ? "Inicio de sesion" : "registro");
  };
  return (
    <section className="py-20 flex justify-center items-center bg-gray-50">
      {/* tarjeta de formulario con borde superior color rosa*/}
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border-t-4 border-annya-rosa">
        {/* Titulo del formulario dinamico, cambia de color depende el estado */}
        <h2 className="text-3xl font-serif text-center mb-8 text-gray-800 ">
          {isLogin ? "Iniciar Sesion" : "Crear Cuenta"}
        </h2>

        <form onSubmit={handLeSubmit} className="space-y-5">
          {/* El siguiente campo de nombre solo aparecera en caso de que isLogin sea falso (!isLogin)*/}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {" "}
                Nombre completo{" "}
              </label>
              <input
                type="text"
                placeholder="Ej. Pepe"
                className="w-full p-3 border border-gray-300 rounded-md focus:border-annya-rosa focus:ring-anny-rosa focus:outline-none transition-all"
              />
            </div>
          )}
          {/* Estos campos siempre aparecen */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {" "}
              Correo electronico{" "}
            </label>
            <input
              type="email"
              placeholder="tu@correo.com"
              className="w-full p-3 border border-gray-300 rounded-md focus:border-annya-rosa focus:ring-anny-rosa focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {" "}
              Contraseña{" "}
            </label>
            <input
              type="password"
              placeholder="*******"
              className="w-full p-3 border border-gray-300 rounded-md focus:border-annya-rosa focus:ring-anny-rosa focus:outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-annya-rosa text-white font-medium py-3 rounded-md hover:bg-annya-azul transition-colors duration-300 shadow-md cursor-pointer mt-4"
          >
            {isLogin ? "Entrar a mi cuenta" : "Registrarme"}
          </button>
        </form>

        {/* El boton magico que cambia de estado */}
        <p className="mt-6 text-center text-sm text-gray-600">
          {isLogin ? " ¿Eres nueva por aqui?" : "¿Ya tienes tu cuenta?"}
          <button
            onClick={() => setLogin(!isLogin)}
            className="text-annya-azul font-bold hover:underline cursor-pointer"
          >
            {isLogin ? "Regístrate" : "Inicia sesión"}
          </button>
        </p>
      </div>
    </section>
  );
}
