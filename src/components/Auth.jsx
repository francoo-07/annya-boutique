//1. Importamos el "Gancho" (hook) de estado desde react

import { useState } from "react";
export default function Auth() {
  //2. La logica de estado (La memoria de componente)
  //isLogin: Es nuestra variable que dice si estamos en modo login (true) o en modo registro (false)
  //setLogin: Es la funcion que usaremos para cambiar esa variable
  const [isLogin, setLogin] = useState(true);

  //NUEVos estados para guardar lo que el usuario escriba
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");

  // Nuevo estado para el mensaje que envia la bd
  const [mensajeUI, setMensajeUI] = useState("");

  //funcion para manejar el envio del formulario // Agregamos la palabra "async" porque la petición a internet toma tiempo
  const handLeSubmit = async (e) => {
    e.preventDefault(); // Evita que la pagina se recargue al enviar el formulario
    setMensajeUI(null); //Limpiamos cualquier mensaje previo

    console.log("Simulando envio al blackend ...");
    console.log("Modo actual:", isLogin ? "Inicio de sesion" : "registro");

    //Si estamos en modo registro (!isLogin)
    if (!isLogin) {
      try {
        console.log("Enviando a python");
        //El (fetch) es el que hhace la coneccion enviando una peticion POST a mi API
        const response = await fetch("http://127.0.0.1:8000/registro", {
          method: "POST",
          headers: {
            "Content-Type": "application/json", //Aqui le deijo que enviamos un JSON
          },
          //Aqui convertimos nuestras variables al formato que pythone espera
          body: JSON.stringify({
            nombre: nombre,
            correo: correo,
            password: password,
          }),
        });
        //leemos la respuesta de python
        const data = await response.json();

        //Aqui usamos el if para ver si el mensaje fue de exito
        if (response.ok) {
          setMensajeUI({ texto: data.mensaje, tipo: "exito" });
        } else {
          //Si el emsaje no fue de exito
          setMensajeUI({ texto: data.detail, tipo: "error" });
        }
      } catch (error) {
        console.error("Error al conectar", error);
        alert("El servidor de python esta apagado o tengo error en el CORS");
      }
    } else {
      console.log("El modo de iniciar sesion se conectara desoues");
    }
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
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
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
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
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
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="*******"
              className="w-full p-3 border border-gray-300 rounded-md focus:border-annya-rosa focus:ring-anny-rosa focus:outline-none transition-all"
            />
          </div>
          {/* MOstramos el mensaje de error o exito */}
          {mensajeUI && (
            <div
              className={`p-3 rounded-md text-sm text-center ${mensajeUI.tipo === "exito" ? " bg-green-100 text-green-700 border border-green-200" : "bg-red-100 text-red-700 border border-red-200"}`}
            >
              {mensajeUI.texto}`
            </div>
          )}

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
