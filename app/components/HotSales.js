"use client";
import { useState } from "react";
import Card from "./Card";

export default function HotSales({cards}) {
    const ofertas = cards.filter(card => card.discount > 0);

    const [mostrarTodo, setMostrarTodo] = useState(false);

    const visible = mostrarTodo ? ofertas : ofertas.slice(0, 3);

    return(
        <section id="hot" className="py-5">
            <div className="container">
                <div className="d-flex align-items-center justify-content-between mb-3">
                <h2 className="h4 mb-0">🔥 Hot Sales</h2>
                <button className="btn btn-outline-primary btn-sm" onClick={() => setMostrarTodo(!mostrarTodo)}>
                    {mostrarTodo ? "Ver menos" : "Ver todas"}
                </button>
                </div>
                <div className="row g-3">
                {visible.map((card, index) => (
                    card.discount > 0 && <Card {...card} key={index} />
                ))}
                </div>
            </div>
        </section>
    )
}