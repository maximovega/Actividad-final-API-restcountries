import { useEffect, useState } from "react";

export default function App() {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population")
      .then((res) => res.json())
      .then((data) => setCountries(data));
  }, []);

  return (
    <div className="container py-4">
      <h1 className="text-center mb-4">Lista de Países</h1>

      <div className="row g-3">
        {countries.map((country) => (
          <div className="col-md-4" key={country.name.common}>
            <div className="card shadow-sm h-100">
              
              <img
                src={country.flags.png}
                className="card-img-top"
                alt={country.name.common}
                style={{ height: "150px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h5 className="card-title">{country.name.common}</h5>

                <p className="mb-1">
                  <strong>Capital:</strong>{" "}
                  {country.capital ? country.capital[0] : "N/A"}
                </p>

                <p className="mb-1">
                  <strong>Población:</strong>{" "}
                  {country.population.toLocaleString()}
                </p>

                <p className="mb-1">
                  <strong>Idiomas:</strong>{" "}
                  {country.languages
                    ? Object.values(country.languages).join(", ")
                    : "N/A"}
                </p>

                <p className="mb-0">
                  <strong>Monedas:</strong>{" "}
                  {country.currencies
                    ? Object.values(country.currencies)
                        .map((c) => `${c.name} (${c.symbol})`)
                        .join(", ")
                    : "N/A"}
                </p>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
