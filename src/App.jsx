import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ContactForm from "./components/ContactForm";
import baobab from "./assets/baobab.png";
import AboutUS from "./components/AboutUS"
import './App.css';

function App() {
const leaves = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  animationDuration: `${20 + Math.random() * 6}s`,
  animationDelay: `${Math.random() * 8}s`,
  fontSize: `${14 + Math.random() * 16}px`,
}));
  return (
    <div className="page">
        {leaves.map((leaf) => (
  <span
    key={leaf.id}
    className="leaf"
    style={{
      left: leaf.left,
      animationDuration: leaf.animationDuration,
      animationDelay: leaf.animationDelay,
      fontSize: leaf.fontSize,
    }}
  >
    🍃
  </span>
))}
        <img src={baobab} className="baobab-tree" alt="baobab backgroung" />
      <Navbar />
      <Hero />
       <AboutUS />
      <ContactForm />
    </div>
  );
}

export default App;
