import CarouselClient from "./components/CarouselClient";
import HotSales from "./components/HotSales";

async function fetchData() {
  const res = await fetch("http://localhost:4000/products");

  if (!res.ok) {
    throw new Error("Error fetching data");
  }

  return res.json();
}

export default async function Home() {
  const cards = await fetchData();

  return (
    <main className="flex-grow-1 mt-1">
      <section>
        <CarouselClient />
      </section>
      {/* ===== SECCIÓN DESTACADA ===== */}
      <section className="bg-white border-bottom">
        <div className="container py-5 d-flex flex-column flex-lg-row align-items-center gap-4">
          <div className="flex-grow-1">
            <h1 className="display-6 fw-bold mb-2">Comé sano, rendí más.</h1>
            <p className="lead mb-3">
              Viandas equilibradas y suplementos confiables, todo en un solo lugar.
            </p>
            <div className="d-flex gap-2">
              <a href="#hot" className="btn btn-primary">
                Ver Hot Sales
              </a>
              <a href="#planes" className="btn btn-outline-primary">
                Ver Planes
              </a>
            </div>
          </div>
          <div className="w-100 w-lg-50">
            <div style={{ background: "#f8f9fa" }}>
              <img
                src="img/mujer-fitness-comiendo-manzana-roja.jpg"
                className="ratio ratio-16x9 rounded-3 border"
                alt=""
              />
            </div>
          </div>
        </div>
      </section>
      {/*HotSales*/}
      <HotSales cards={cards} />
      {/*Planes*/}
      <section id="planes" className="py-5 bg-light border-top border-bottom">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between mb-3">
            <h2 className="h4 mb-0">🥗 Planes prearmados</h2>
            <a href="#" className="btn btn-outline-primary btn-sm">
              Comparar planes
            </a>
          </div>
        </div>
        {/*Low-calorie card*/}
      </section>
</main>

  );
}
