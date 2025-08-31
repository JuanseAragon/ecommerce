import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import "./globals.css";
import { Poppins } from 'next/font/google'
import 'bootstrap/dist/css/bootstrap.min.css'
import './globals.css'
import Link from 'next/link';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400','500','600','700'],
})

export const metadata = {
  title: "NutriFit",
  description: "Tu tienda de suplementos y viandas saludables.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar navbar-expand-lg navbar-dark bg-green-dark sticky-top">
          <div className="container">
            <Link className="navbar-brand fw-bold logo-mark" href="/">
              Nutri<span className="text-primary">Fit</span>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#mainNav"
              aria-controls="mainNav"
              aria-expanded="false"
              aria-label="Alternar navegación"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div id="mainNav" className="collapse navbar-collapse">
              <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" href="/">
                    Inicio
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/viandas">
                    Viandas
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/suplementos">
                    Suplementos
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" href="/contacto">
                    Contacto
                  </Link>
                </li>
                <li className="nav-item ms-lg-2">
                  <Link className="btn btn-primary btn-sm" href="#">
                    Iniciar sesión
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <Link className="nav-link mx-lg-4" href="/carrito">
            <i className="bi bi-cart-fill" />
          </Link>
        </nav>
        {children}
        <footer className="border-top py-4 mt-auto">
          <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3">
            <div>
              <strong>
                Nutri<span className="text-primary">Fit</span>
              </strong>
              <div className="small text-muted">
                Viandas saludables y suplementos de calidad.
              </div>
            </div>
            <ul className="nav small">
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Términos
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Privacidad
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Ayuda
                </a>
              </li>
            </ul>
          </div>
        </footer>

      </body>
    </html>
  );
}
