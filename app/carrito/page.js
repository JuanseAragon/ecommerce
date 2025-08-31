import Link from "next/link";

export default function Carrito(){
    return(
        <main className="flex-grow-1">
  <header className="border-bottom">
    <div className="container py-4">
      <h1 className="h3 mb-1">Tu carrito</h1>
      <p className="text-muted mb-0">
        Revisá los productos antes de finalizar la compra.
      </p>
    </div>
  </header>
  <section className="py-4">
    <div className="container">
      <div className="row g-4">
        {/* Lista de productos */}
        <div className="col-12 col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 mb-0">Productos</h2>
            <button className="btn btn-outline-secondary btn-sm">
              <i className="bi bi-x-circle" /> Vaciar carrito
            </button>
          </div>
          {/* Item 1 */}
          <article className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex gap-3">
                <img
                  src="https://picsum.photos/seed/cart1/120/80"
                  className="rounded border"
                  alt="Producto 1"
                  width={120}
                  height={80}
                />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h3 className="h6 mb-1">Whey Protein 1kg Vainilla</h3>
                      <div className="text-muted small">
                        Proteína • 24g por scoop
                      </div>
                    </div>
                    <button
                      className="btn btn-link text-danger p-0"
                      title="Eliminar"
                    >
                      <i className="bi bi-trash3" />
                    </button>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mt-3">
                    {/* Controles de cantidad (mock) */}
                    <div
                      className="btn-group"
                      role="group"
                      aria-label="Cantidad"
                    >
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="bi bi-dash" />
                      </button>
                      <span className="px-3 py-1 border small">1</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="bi bi-plus" />
                      </button>
                    </div>
                    <div className="fw-bold">$29.990</div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          {/* Item 2 */}
          <article className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex gap-3">
                <img
                  src="https://picsum.photos/seed/cart2/120/80"
                  className="rounded border"
                  alt="Producto 2"
                  width={120}
                  height={80}
                />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h3 className="h6 mb-1">Creatina Monohidratada 300g</h3>
                      <div className="text-muted small">
                        Fuerza • Micronizada
                      </div>
                    </div>
                    <button
                      className="btn btn-link text-danger p-0"
                      title="Eliminar"
                    >
                      <i className="bi bi-trash3" />
                    </button>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mt-3">
                    <div
                      className="btn-group"
                      role="group"
                      aria-label="Cantidad"
                    >
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="bi bi-dash" />
                      </button>
                      <span className="px-3 py-1 border small">2</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="bi bi-plus" />
                      </button>
                    </div>
                    <div className="fw-bold">
                      $35.980 <small className="text-muted">(2×$17.990)</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          {/* Item 3 */}
          <article className="card shadow-sm mb-3">
            <div className="card-body">
              <div className="d-flex gap-3">
                <img
                  src="https://picsum.photos/seed/cart3/120/80"
                  className="rounded border"
                  alt="Producto 3"
                  width={120}
                  height={80}
                />
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h3 className="h6 mb-1">2x1 Viandas Congeladas</h3>
                      <div className="text-muted small">Pack semanal</div>
                    </div>
                    <button
                      className="btn btn-link text-danger p-0"
                      title="Eliminar"
                    >
                      <i className="bi bi-trash3" />
                    </button>
                  </div>
                  <div className="d-flex align-items-center justify-content-between mt-3">
                    <div
                      className="btn-group"
                      role="group"
                      aria-label="Cantidad"
                    >
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="bi bi-dash" />
                      </button>
                      <span className="px-3 py-1 border small">1</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        type="button"
                      >
                        <i className="bi bi-plus" />
                      </button>
                    </div>
                    <div className="fw-bold">$9.990</div>
                  </div>
                </div>
              </div>
            </div>
          </article>
          {/* Nota */}
          <p className="small text-muted">
            *Los controles de cantidad y eliminar son solo UI (mockup).
          </p>
        </div>
        {/* Resumen */}
        <aside className="col-12 col-lg-4">
          <div className="card shadow-sm position-sticky" style={{ top: 88 }}>
            <div className="card-body">
              <h2 className="h6">Resumen</h2>
              <div className="d-flex justify-content-between small text-muted">
                <span>Subtotal</span>
                <span>$75.960</span>
              </div>
              <div className="d-flex justify-content-between small text-muted">
                <span>Envío</span>
                <span>A calcular</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between">
                <strong>Total</strong>
                <strong>$75.960</strong>
              </div>
              <Link
                href="/confirmacion"
                className="btn btn-primary w-100 mt-3"
              >
                Completar compra
              </Link>
              <Link
                href="/viandas"
                className="btn btn-outline-secondary w-100 mt-2"
              >
                Seguir comprando
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</main>

    )
}