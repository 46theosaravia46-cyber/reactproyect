import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Cards from "./components/Cards";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import "./styles/navbar.css";
import "./styles/home.css";
import "./styles/cards.css";
import "./styles/gallery.css";
import "./styles/contact.css";
import "./styles/footer.css";

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <Cards />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
