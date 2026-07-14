import { useState, useEffect, useRef } from "react";
import "./Hero.css";

export default function Hero() {
  const [selected, setSelected] = useState(null);
  const [countryData, setCountryData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [hovered, setHovered] = useState(null);
  const mapRef = useRef(null);
  const pathsRef = useRef([]);

  const fetchCountryData = async (id, name) => {
    /*Uses the id and name provdied directly from the scg image, code is below*/
    setSelected({id, name});
    setCountryData(null);
    setLoading(true);
    try {
    const baseUrl = `https://api.worldbank.org/v2/country/${id}`; /* API url used for the country info*/
    const indicators = [
    /* A list of the indicators we have chosen to show on the website*/
      "SP.POP.TOTL",
      "SP.DYN.LE00.IN",
      "NY.GDP.PCAP.CD",
      "SE.TER.ENRR",
      "EN.ATM.CO2E.PC",
      "EG.ELC.ACCS.ZS",
      "IT.NET.USER.ZS",
      "SL.UEM.TOTL.ZS",
      "NY.GDP.MKTP.CD"
    ];

    const [infoRes, ...indicatorRes] = await Promise.all([
      fetch(`${baseUrl}?format=json`),
      ...indicators.map((code) =>
        fetch(`${baseUrl}/indicator/${code}?format=json&mrv=1`)
      ),
    ]);

    const infoJson = await infoRes.json();
    const indicatorJsons = await Promise.all(indicatorRes.map((r) => r.json()));

    const info = infoJson[1]?.[0];
    const [pop, life, gdpPerCapita, school, co2, electric, internet, unemployment, gdp] =
      indicatorJsons.map((j) => j[1]?.[0]?.value);


    setCountryData({
    /* Sets the info received from the API to the variables needed*/
      name: info?.name || name,
      capital: info?.capitalCity || "—",
      region: info?.region?.value || "—",
      incomeLevel: info?.incomeLevel?.value || "—",
      population: pop ? (pop / 1_000_000).toFixed(1) + "M" : "—",
      lifeExpectancy: life ? life.toFixed(1) + " years" : "—",
      gdpPerCapita: gdpPerCapita ? "$" + Math.round(gdpPerCapita).toLocaleString() : "—",
      gdp: gdp ? "$" + (gdp/ 1_000_000_000).toFixed(1) + "B" : "—",
      tertiaryEnrollment: school ? school.toFixed(1) + "%" : "—",
      co2: co2 ? co2.toFixed(2) + " t/capita" : "—",
      electricity: electric ? electric.toFixed(1) + "%" : "—",
      internet: internet ? internet.toFixed(1) + "%" : "—",
      unemployment: unemployment ? unemployment.toFixed(1) + "%" : "—",
    });
    } catch (e) {
        setCountryData({error: true});
    } finally {
        setLoading(false);
    }
  };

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
         /* This code takes the svg attributes and assigns them to id and name to match with the API*/
          const id = path.getAttribute("data-id") || ""; 
          const name = path.getAttribute("data-name") || id;

          /* This code applies to the svg, e.g. the fill is what the countries will be coloured, stroke is the outline, etc...*/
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
            path.style.fill = "transparent";
            setHovered(null);
            });

          path.addEventListener("click", () => {
            fetchCountryData(id, name);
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
    setSelected(null);
    setCountryData(null);
  };

  return (
    <section className="hero" id="map">
        <div className="hero-content">
            <div className="hero-heading">
                <h2>Explore Africa by its Markets - A demo of our 3D interactive map</h2>
                <p>
                    Click any country to access general, population, economic and infastructural indicators.
                </p>
            </div>
      <div className="hero-map-container">
        <div ref={mapRef} style={{ width: "100%", height: "100%" }} />
        {hovered && <div className="map-tooltip">{hovered}</div>}
      </div>
      </div>

      {selected && (
        <div className="modal-overlay" onClick={clearSelection}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="panel-close" onClick={clearSelection}>✕</button>

            {loading && <p className="panel-loading">Loading... </p>}

            {!loading && countryData && !countryData.error && (
                <>
                    <h2 className="panel-country">{countryData.name}</h2>

                    <div className="panel-section-title">General</div>
                    <div className="panel-row">
                        <span className="panel-label">Capital</span>
                        <span className="panel-value">{countryData.capital || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">Region</span>
                        <span className="panel-value">{countryData.region || "-" }</span>
                    </div>

                    <div className="panel-section-title">People</div>
                    <div className="panel-row">
                        <span className="panel-label">Population</span>
                        <span className="panel-value">{countryData.population || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">Life Expectancy</span>
                        <span className="panel-value">{countryData.lifeExpectancy || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">Unemplyment Rate</span>
                        <span className="panel-value">{countryData.unemployment || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">Tertiary Enrollment (%)</span>
                        <span className="panel-value">{countryData.tertiaryEnrollment || "-" }</span>
                    </div>

                    <div className="panel-section-title">Economy & Infastructure</div>
                    <div className="panel-row">
                        <span className="panel-label">GDP (in $US)</span>
                        <span className="panel-value">{countryData.gdp || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">GDP per Capita(in $US)</span>
                        <span className="panel-value">{countryData.gdpPerCapita || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">Internet Users</span>
                        <span className="panel-value">{countryData.internet || "-" }</span>
                    </div>
                    <div className="panel-row">
                        <span className="panel-label">CO2 Emission</span>
                        <span className="panel-value">{countryData.co2 || "-" }</span>
                    </div>
                </>
            )}

            {!loading && countryData?.error && (
                <p style={{color: "red", marginTop: "1rem"}}>
                    Failed to load data for {selected.name}.
                </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
