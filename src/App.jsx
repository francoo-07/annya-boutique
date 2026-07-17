import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
//import Catalog from "./components/Catalog";
import Auth from "./components/Auth";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* 2. componente hero  */}
        <Hero />
        <Auth />
        <Footer />
      </main>
    </div>
  );
}
export default App;
