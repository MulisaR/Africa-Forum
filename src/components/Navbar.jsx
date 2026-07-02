import './Navbar.css'

function Navbar() {
    {/* Click text on navbar to autoscroll to that section of the page */}
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="navbar">
      <h1 onClick={() => scrollTo("home")}>The Africa Forum</h1>
      <ul>
        <li onClick={() => scrollTo("map")}>Map</li>
        <li onClick={() => scrollTo("about")}>About Us</li>
      </ul>
      <button className="navbar-cta" onClick={() => scrollTo("contact")}>
        Contact Us
      </button>
    </nav>
  );
}
export default Navbar;