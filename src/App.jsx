import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Auth from "./components/Auth";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* El Navbar siempre se mostrará arriba en todas las páginas */}
      <Navbar />

      {/* El contenido dinámico que cambia según la URL */}
      <main className="flex-grow">
        <Routes>
          {/* Ruta principal (/): Muestra el banner y el catálogo */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Catalog />
              </>
            }
          />

          <Route path="/login" element={<Auth />} />
        </Routes>
      </main>

      {/* El Footer siempre se mostrará al fondo en todas las páginas */}
      <Footer />
    </div>
  );
}
export default App;
