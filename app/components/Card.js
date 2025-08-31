import Link from "next/link";

export default function Card({id, imageSrc, title, description, discount, originalPrice }) {
    return (
        <div className="col-12 col-sm-6 col-lg-4">
            <article className="card h-100">
                <Link className="btn btn-link btn-sm p-0" href={`/viandas/${id}`}>
                    <img src={imageSrc} className="card-img-top" alt="Combo Proteico" />
                </Link>
                <div className="card-body d-flex flex-column">
                {discount > 0 ? (
                    <span className="badge text-bg-success w-fit mb-2">-{discount}% OFF</span>
                ) : null}
                <h5 className="card-title">{title}</h5>
                <p className="card-text small text-muted">
                    {description}
                </p>
                <div className="mt-auto pt-2 d-flex align-items-center justify-content-between">
                    <span className="fw-bold">
                    ${Math.round(originalPrice)}{" "}
                    {discount > 0 ? (
                        <small className="text-muted text-decoration-line-through">
                        ${Math.round(originalPrice - (originalPrice * discount) / 100)}
                    </small>
                    ) : null}
                    </span>
                    <a href="#" className="btn btn-primary btn-sm">
                        Agregar
                    </a>
                </div>
                </div>
            </article>
        </div>
    );
}
