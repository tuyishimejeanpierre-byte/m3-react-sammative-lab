function ProductCard({product}){
return(
    <div className="product-card">
<img src={product.image} alt={product.name} width ="200" />

<h2>{product.name}</h2>
<p>{product.description}</p>
<p><strong>Origin:</strong>{product.origin}</p>
<p><strong>Price:</strong> {product.price}</p>
    </div>
)
}
export default ProductCard