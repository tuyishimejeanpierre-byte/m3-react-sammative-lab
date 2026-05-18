function ProductCard({product}){
return(
    <div className="product-card">
<img src={product.image} alt={product.name} />

<div className="product-content">
<h2>{product.name}</h2>
<p className="product-description">{product.description}</p>

<p className="product-meta"><strong>Origin:</strong> {""}{product.origin}</p>
<p className="price">${product.price}</p>
    </div>
    </div>
)
}
export default ProductCard