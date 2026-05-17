import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import { getProducts } from "../services/API"

function Shop(){
    const[products, setProducts] = useState([])

    useEffect(() => {
async function loadProducts(){
    try {
        const data = await getProducts()
        setProducts(data)
    }catch(error){
console.error(error)
    }
}
loadProducts()
    },[])
    return(
        <div>
            <h1>Shop products</h1>
            <div className="products-grid">
                {products.map((product) => (
                    <ProductCard  key={product.id}
                    product={product}/>
                ))}
            </div>
        </div>
    )
}
export default Shop