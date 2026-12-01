import { Navbar } from "./landing/Navbar";
import { Hero } from "./landing/Hero";
import { About } from "./landing/About";
import { PracticeAreas } from "./landing/PracticeAreas";
import { Estudios } from "./landing/Estudios";
import { ContactForm } from "./landing/ContactForm";
import { FAQ } from "./landing/FAQ";
import { Footer } from "./landing/Footer";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <PracticeAreas />
        <About />
        <Estudios />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}

export default App;
