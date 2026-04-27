import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContactForm from "./components/ContactForm";
import baobab from "./assets/baobab.png";
import './App.css';

function App() {
  return (
    <div className="page">
        <img src={baobab} className="baobab-tree" alt="baobab backgroung" />
      <Navbar />
      <Hero />
      <ContactForm />
    </div>
  );
}

export default App;
