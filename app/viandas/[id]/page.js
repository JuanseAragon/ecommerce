import Image from "next/image";
import TabComponent from "../../components/Tab";

async function fetchData(id) {
  const res = await fetch(`http://localhost:4000/products/${id}`);

  if (!res.ok) {
    throw new Error("Error fetching data");
  }

  return res.json();
}



export default async function ProductoPage({params}) {
    const product = await fetchData(params.id);

    return(
        <section className="container py-4">
            <div className="row g-4">
                {/* Columna imagen */}
                <div className="col-12 col-lg-6">
                <div className="ratio ratio-4x3 rounded overflow-hidden shadow-sm">
                    <Image
                    src={`/${product.imageSrc.replace(/^\/?/, '')}`}
                    alt={product.title}
                    className="w-100 h-100 object-fit-cover"
                    width={600}
                    height={360}
                    />
                </div>
                {/* Mini galería */}
                <div className="d-flex gap-2 mt-2">
                    <button className="thumb-btn rounded overflow-hidden border-0 p-0">
                    <img
                        src="https://picsum.photos/seed/vianda1a/160/120"
                        alt=""
                        className="thumb-img"
                    />
                    </button>
                    <button className="thumb-btn rounded overflow-hidden border-0 p-0">
                    <img
                        src="https://picsum.photos/seed/vianda1b/160/120"
                        alt=""
                        className="thumb-img"
                    />
                    </button>
                    <button className="thumb-btn rounded overflow-hidden border-0 p-0">
                    <img
                        src="https://picsum.photos/seed/vianda1c/160/120"
                        alt=""
                        className="thumb-img"
                    />
                    </button>
                </div>
                </div>
                {/* Columna info */}
                <div className="col-12 col-lg-6">
                <div className="d-flex align-items-center gap-2 mb-2">
                    {product.discount > 0 ? <span className="badge text-bg-success">-{product.discount}% OFF</span> : null}
                    {product.tags.map(tag => (
                        <span key={tag} className="badge text-bg-secondary">{tag}</span>
                    ))}
                </div>
                <h1 className="h3 mb-2">{product.title}</h1>
                <p className="text-muted mb-3">
                   {product.description}
                </p>
                {/* Precio */}
                <div className="d-flex align-items-baseline gap-2 mb-3">
                    {product.discount > 0 ? (
                        <>
                            <span className="h4 mb-0">{product.originalPrice - (product.originalPrice * product.discount / 100)}$</span>
                            <span className="text-decoration-line-through text-muted">{product.originalPrice}$</span>
                            <small className="text-success">Ahorro ${product.originalPrice - (product.originalPrice - (product.originalPrice * product.discount / 100))}$</small>
                        </>
                    ) : (
                        <>
                            <span className="h4 mb-0">{product.originalPrice}$</span>
                        </>
                    )}
                </div>
                {/* Selector cantidad + Agregar */}
                <form className="row g-2 align-items-end mb-3" onsubmit="return false;">
                    <div className="col-6 col-sm-4">
                    <label className="form-label small">Cantidad</label>
                    <input
                        type="number"
                        min={1}
                        defaultValue={1}
                        className="form-control"
                    />
                    </div>
                    <div className="col-12 col-sm-8 d-grid d-sm-block">
                    <button className="btn btn-primary btn-lg mt-2 mt-sm-0">
                        Agregar al carrito
                    </button>
                    </div>
                </form>
                {/* Estado / stock */}
                <p className="small mb-4">
                    {product.stock > 0 ? (
                        <span className="text-success fw-semibold">En stock</span>
                    ) : (
                        <span className="text-danger fw-semibold">Sin stock</span>
                    )} • Envío en
                    24–48 hs
                </p>
                {/* Pestañas info */}
                <TabComponent product={product} />
                {/* Acciones secundarias */}
                <div className="d-flex gap-3 mt-3">
                    <a href="viandas.html" className="link-secondary">
                    ← Volver a viandas
                    </a>
                </div>
                </div>
            </div>
            </section>
    );
}