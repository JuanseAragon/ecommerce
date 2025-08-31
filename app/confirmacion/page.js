import Link from "next/link";

export default function Confirmacion(){
    return(
        <main className="container py-5 flex-grow-1">
            <div className="text-center">
                <div className="display-6 mb-2">¡Compra confirmada!</div>
                <p className="lead text-muted">
                Recibimos tu pedido. Te enviaremos un email con los detalles de la compra.
                </p>
                <Link href="/" className="btn btn-primary mt-3">
                Volver al inicio
                </Link>
            </div>
            </main>
    )
}