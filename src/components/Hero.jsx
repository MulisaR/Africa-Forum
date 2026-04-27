import heroImg from "../assets/hero.png";
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <img src={heroImg} alt="hero" className="hero-img" />
      <h1 className="hero-title">The Africa Forum</h1>
    </section>
  );
}

export default Hero;