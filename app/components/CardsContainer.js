"use client";
import { useMemo, useState } from "react";
import Card from "./Card";
import FiltroViandas from "./Filtro"; // <<-- te faltaba este import

function aplicarFiltro(inputValue, tipoDieta, rangoCalorias, precioOrden, datos = []) {
  let filtered = datos;

  // Texto (title, description, ingredientes)
  if (inputValue) {
    const q = inputValue.toLowerCase();
    filtered = filtered.filter(card =>
      (card.title ?? "").toLowerCase().includes(q) ||
      (card.description ?? "").toLowerCase().includes(q) ||
      (card.ingredientes ?? []).some(i => (i ?? "").toLowerCase().includes(q))
    );
  }

  // Dieta / tags
  if (tipoDieta) {
    const t = tipoDieta.toLowerCase();
    filtered = filtered.filter(card =>
      (card.tags ?? []).map(s => (s ?? "").toLowerCase()).includes(t)
    );
  }

  // Rango de calorías
  if (rangoCalorias) {
    filtered = filtered.filter(card => {
      const kcal = card.nutrition?.kcal;
      if (kcal == null) return false;
      if (rangoCalorias === "<400") return kcal < 400;
      if (rangoCalorias === "400-600") return kcal >= 400 && kcal <= 600;
      if (rangoCalorias === ">600") return kcal > 600;
      return true;
    });
  }

  // Orden por precio
  if (precioOrden) {
    filtered = [...filtered].sort((a, b) => {
      if (precioOrden === "menorPrecio") return (a.originalPrice ?? 0) - (b.originalPrice ?? 0);
      if (precioOrden === "mayorPrecio") return (b.originalPrice ?? 0) - (a.originalPrice ?? 0);
      return 0;
    });
  }

  return filtered;
}

export default function CardsContainer({ datos = [] }) {
  const [inputValue, setInputValue] = useState("");
  const [tipoDieta, setTipoDieta] = useState("");
  const [rangoCalorias, setRangoCalorias] = useState("");
  const [precioOrden, setPrecioOrden] = useState("");

  const datosFiltrados = useMemo(
    () => aplicarFiltro(inputValue, tipoDieta, rangoCalorias, precioOrden, datos),
    [inputValue, tipoDieta, rangoCalorias, precioOrden, datos]
  );

  return (
    <div>
      <FiltroViandas
        inputValue={inputValue}
        setInputValue={setInputValue}
        tipoDieta={tipoDieta}
        setTipoDieta={setTipoDieta}
        rangoCalorias={rangoCalorias}
        setRangoCalorias={setRangoCalorias}
        precioOrden={precioOrden}
        setPrecioOrden={setPrecioOrden}
      />

      <section className="py-4">
        <div className="container">
          <div className="row g-3">
            {datosFiltrados.length === 0 ? (
              <p className="text-muted">No encontramos resultados con esos filtros.</p>
            ) : (
              datosFiltrados.map(card => <Card key={card.id} {...card} />)
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
