import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import { getProducts } from "../services/API"
import SearchBar from "../components/SearchBar"

function Shop(){
    const[products, setProducts] = useState([])
    const[searchTerm, setSearchTerm]=useState("")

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

    const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
)
    return(
        <div>
            <h1>Shop products</h1>
            <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}/>
            <div className="products-grid">
                {filteredProducts.map((product) => (
                    <ProductCard  key={product.id}
                    product={product}/>
                ))}
            </div>
        </div>
    )
}
export default Shop