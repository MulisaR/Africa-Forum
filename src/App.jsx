import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContactForm from "./components/ContactForm";
import AboutUS from "./components/AboutUS"
import './App.css';
import IntroBanner from "./components/IntroBanner";

function App() {
  return (
    <div className="page"> {/* page layout with sections in order */}
        <Navbar />
      <IntroBanner/>
      <Hero />
       <AboutUS />
      <ContactForm />
    </div>
  );
}

export default App;
