import CardsContainer from "../components/CardsContainer";

async function fetchData() {
  const res = await fetch("http://localhost:4000/products?category=suplemento");

  if (!res.ok) {
    throw new Error("Error fetching data");
  }

  return res.json();
}

export default async function SuplementosPage() {
  const datos = await fetchData();

  return (
      <main className="flex-grow-1">
          <header className="border-bottom">
              <div className="container py-4">
              <h1 className="h3 mb-1">Suplementos</h1>
              <p className="text-muted mb-0">
                  Suplementos nutricionales para potenciar tu dieta.
              </p>
              </div>
          </header>
            <CardsContainer datos={datos} />
          </main>
  
    );
}