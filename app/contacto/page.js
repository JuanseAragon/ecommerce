import Link from "next/link";
import Image from "next/image";

export default function Contacto() {
    return (
        <main className="flex-grow-1">
            <header className="border-bottom">
                <div className="container py-4">
                <h1 className="h3 mb-1">Contacto</h1>
                <p className="text-muted mb-0">
                    ¿Tenés dudas sobre planes, envíos o compras? Escribinos y te respondemos
                    a la brevedad.
                </p>
                </div>
            </header>
            <section className="py-4">
                <div className="container">
                <div className="row g-4">
                    {/* Formulario de contacto */}
                    <div className="col-12 col-lg-7">
                    <div className="card shadow-sm h-100">
                        <div className="card-body p-4">
                        <form action="#" method="post" noValidate="">
                            <div className="row g-3">
                            <div className="col-12">
                                <label className="form-label" htmlFor="nombre">
                                Nombre y apellido
                                </label>
                                <input
                                id="nombre"
                                name="nombre"
                                type="text"
                                className="form-control"
                                placeholder="Tu nombre"
                                required=""
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label" htmlFor="email">
                                Email
                                </label>
                                <input
                                id="email"
                                name="email"
                                type="email"
                                className="form-control"
                                placeholder="tu@mail.com"
                                required=""
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label" htmlFor="tel">
                                Teléfono (opcional)
                                </label>
                                <input
                                id="tel"
                                name="telefono"
                                type="tel"
                                className="form-control"
                                placeholder="+54 9 ..."
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label" htmlFor="motivo">
                                Motivo
                                </label>
                                <select id="motivo" name="motivo" className="form-select">
                                <option>Consulta general</option>
                                <option>Planes y viandas</option>
                                <option>Suplementos</option>
                                <option>Estado de mi pedido</option>
                                <option>Alianzas / Empresas</option>
                                </select>
                            </div>
                            <div className="col-12">
                                <label className="form-label" htmlFor="mensaje">
                                Mensaje
                                </label>
                                <textarea
                                id="mensaje"
                                name="mensaje"
                                className="form-control"
                                rows={6}
                                placeholder="Contanos en qué podemos ayudarte"
                                required=""
                                defaultValue={""}
                                />
                            </div>
                            <div className="col-12 d-flex align-items-center gap-2">
                                <input
                                className="form-check-input"
                                type="checkbox"
                                id="terminos"
                                required=""
                                />
                                <label
                                className="form-check-label small text-muted"
                                htmlFor="terminos"
                                >
                                Acepto los <a href="#">Términos</a> y la{" "}
                                <a href="#">Política de Privacidad</a>.
                                </label>
                            </div>
                            <div className="col-12 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary">
                                Enviar
                                </button>
                            </div>
                            </div>
                        </form>
                        </div>
                    </div>
                    </div>
                    {/* Datos de contacto / Ubicación */}
                    <div className="col-12 col-lg-5">
                    <div className="card shadow-sm h-100">
                        <div className="card-body p-4 d-flex flex-column">
                        <h2 className="h5">Datos de contacto</h2>
                        <ul className="list-unstyled small mb-4">
                            <li className="mb-2">
                            <strong>Email:</strong>{" "}
                            <a href="mailto:hola@nutrifit.com">hola@nutrifit.com</a>
                            </li>
                            <li className="mb-2">
                            <strong>WhatsApp:</strong> <a href="#">+54 9 11 1234-5678</a>
                            </li>
                            <li className="mb-2">
                            <strong>Horario:</strong> Lun a Vie, 9–18 h
                            </li>
                            <li className="mb-2">
                            <strong>Dirección:</strong> Av. Saludable 123, CABA
                            </li>
                        </ul>
                        <h3 className="h6">Ubicación</h3>
                        <div className="ratio ratio-16x9 rounded-3 border bg-light d-flex align-items-center justify-content-center text-muted small">
                            <Link href="https://maps.app.goo.gl/xfN6g2bDgUduUf3y5" target="_blank" rel="noopener noreferrer">
                                <Image src="/img/mapa.png" alt="Mapa" fill />
                            </Link>
                        </div>
                        <div className="mt-3 small text-muted">
                            También podés escribir por Instagram o TikTok.
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                </div>
            </section>
            </main>

    )
}