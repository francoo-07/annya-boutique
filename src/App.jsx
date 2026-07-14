import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Catalog from "./components/Catalog";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* 2. componente hero  */}
        <Hero />
        <Catalog />
        <Footer />
      </main>
    </div>
  );
}
export default App;
