"use client";
import { useState } from "react";


export default function FiltroViandas({
  inputValue, setInputValue,
  tipoDieta, setTipoDieta,
  rangoCalorias, setRangoCalorias,
  precioOrden, setPrecioOrden
}) {

    return(
        <section className="filters-bar border-bottom">
            <div className="container py-3">
            <div className="row g-2 align-items-center">
                {/* Búsqueda */}
                <div className="col-12 col-md-4">
                <label htmlFor="buscar" className="form-label small mb-1">
                    Buscar
                </label>
                <input
                    id="buscar"
                    type="search"
                    className="form-control"
                    placeholder="Ej: pollo, quinoa, vegano"
                    onChange={e => setInputValue(e.target.value)}
                />
                </div>
                {/* Tipo de dieta */}
                <div className="col-6 col-md-3">
                <label className="form-label small mb-1">Tipo de dieta</label>
                <select className="form-select" onChange={e => setTipoDieta(e.target.value)}>
                    <option value="">Todas</option>
                    <option value="low-calories">Low Calories</option>
                    <option value="high-protein">High Protein</option>
                    <option value="veggie">Veggie</option>
                    <option value="sin-gluten">Sin gluten</option>
                </select>
                </div>
                {/* Calorías */}
                <div className="col-6 col-md-3">
                <label className="form-label small mb-1">Calorías</label>
                <select className="form-select" onChange={e => setRangoCalorias(e.target.value)}>
                    <option value="">Cualquier valor</option>
                    <option value="<400">&lt; 400 kcal</option>
                    <option value="400-600">400–600 kcal</option>
                    <option value=">600">&gt; 600 kcal</option>
                </select>
                </div>
                {/* Ordenar */}
                <div className="col-12 col-md-2">
                <label className="form-label small mb-1">Ordenar</label>
                <select className="form-select" onChange={e => setPrecioOrden(e.target.value    )}>
                    <option value="menorPrecio">Menor precio</option>
                    <option value="mayorPrecio">Mayor precio</option>
                </select>
                </div>
            </div>
            {/* Chips de categorías (no funcional) */}
            </div>
        </section>
    )
}
