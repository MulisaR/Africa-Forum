import { useState, useEffect, useRef } from "react";
import "./Hero.css";

const COUNTRY_DATA = {
  NG: { name: "Nigeria", capital: "Abuja", population: "220 million", region: "West Africa", currency: "Naira (₦)", fact: "Largest economy in Africa and most populous country on the continent." },
  ET: { name: "Ethiopia", capital: "Addis Ababa", population: "126 million", region: "East Africa", currency: "Birr (ETB)", fact: "One of the oldest nations in the world, never colonized except briefly by Italy." },
  EG: { name: "Egypt", capital: "Cairo", population: "104 million", region: "North Africa", currency: "Egyptian Pound (EGP)", fact: "Home to one of the world's oldest civilizations and the Great Pyramids of Giza." },
  KE: { name: "Kenya", capital: "Nairobi", population: "54 million", region: "East Africa", currency: "Kenyan Shilling (KES)", fact: "Famous for the Great Rift Valley and the annual Great Wildebeest Migration." },
  ZA: { name: "South Africa", capital: "Pretoria / Cape Town", population: "60 million", region: "Southern Africa", currency: "Rand (ZAR)", fact: "Has three capital cities and 11 official languages." },
  GH: { name: "Ghana", capital: "Accra", population: "32 million", region: "West Africa", currency: "Ghanaian Cedi (GHS)", fact: "First sub-Saharan country to gain independence from colonial rule, in 1957." },
  TZ: { name: "Tanzania", capital: "Dodoma", population: "63 million", region: "East Africa", currency: "Tanzanian Shilling (TZS)", fact: "Home to Mount Kilimanjaro, Africa's highest peak at 5,895 metres." },
  MA: { name: "Morocco", capital: "Rabat", population: "37 million", region: "North Africa", currency: "Moroccan Dirham (MAD)", fact: "Home to the University of al-Qarawiyyin, founded in 859 AD — the world's oldest." },
  SN: { name: "Senegal", capital: "Dakar", population: "17 million", region: "West Africa", currency: "West African CFA franc", fact: "Known as the gateway to Africa, famous for its music and the pink Retba Lake." },
};

export default function Hero() {
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);
  const mapRef = useRef(null);
  const pathsRef = useRef([]);

  useEffect(() => {
    fetch("/africa.svg")
      .then((r) => r.text())
      .then((svgText) => {
        if (!mapRef.current) return;
        mapRef.current.innerHTML = svgText;

        const svg = mapRef.current.querySelector("svg");
        if (!svg) return;
        svg.setAttribute("width", "100%");
        svg.setAttribute("height", "100%");
        svg.removeAttribute("style");
        svg.style.display = "block";

        const paths = svg.querySelectorAll("path");
        pathsRef.current = paths;

        paths.forEach((path) => {
          const id = path.getAttribute("data-id") || "";
          const name = path.getAttribute("data-name") || id;

          path.style.fill = "transparent";
          path.style.stroke = "rgba(0, 0, 0, 0.9)";
          path.style.strokeWidth = "0.8";
          path.style.cursor = "pointer";
          path.style.transition = "fill 0.15s ease";

          path.addEventListener("mouseenter", () => {
            path.style.fill = "rgba(232, 168, 118, 0.5)";
            setHovered(name);
          });

          path.addEventListener("mouseleave", () => {
            setHovered(null);
            setSelected((prev) => {
              path.style.fill = "transparent";
              return prev;
            });
          });

          path.addEventListener("click", () => {
            pathsRef.current.forEach((p) => (p.style.fill = "transparent"));
            path.style.fill = "transparent";
            const data = COUNTRY_DATA[id];
            setSelected(data ? { ...data, id } : { name, id });
          });
        });
      })
      .catch(() => {
        if (mapRef.current) {
          mapRef.current.innerHTML = "<p style='color:red'>Failed to load africa.svg — make sure it's in the public/ folder.</p>";
        }
      });
  }, []);

  const clearSelection = () => {
    pathsRef.current.forEach((p) => (p.style.fill = "transparent"));
    setSelected(null);
  };

  return (
    <section className="hero">
      <div className="hero-map-container">
        <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
        {hovered && <div className="map-tooltip">{hovered}</div>}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={clearSelection}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="panel-close" onClick={clearSelection}>✕</button>
            <h2 className="panel-country">{selected.name}</h2>
            {selected.capital ? (
              <>
                <div className="panel-row"><span className="panel-label">Region</span><span className="panel-value">{selected.region}</span></div>
                <div className="panel-row"><span className="panel-label">Capital</span><span className="panel-value">{selected.capital}</span></div>
                <div className="panel-row"><span className="panel-label">Population</span><span className="panel-value">{selected.population}</span></div>
                <div className="panel-row"><span className="panel-label">Currency</span><span className="panel-value">{selected.currency}</span></div>
                <p className="panel-fact">"{selected.fact}"</p>
              </>
            ) : (
              <p className="panel-value" style={{ marginTop: "1rem", opacity: 0.7 }}>
                No info yet for {selected.name}. Coming soon!
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
