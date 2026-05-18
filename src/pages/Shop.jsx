import { useEffect, useState } from "react"
import ProductCard from "../components/ProductCard"
import { getProducts } from "../services/API"
import SearchBar from "../components/SearchBar"
import useProducts from "../context/useProducts"
import "../styles/Shop.css"

function Shop(){
    const {products} = useProducts()
    const[searchTerm, setSearchTerm]=useState("")

   

    const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLocaleLowerCase())
)
    return(
        <div className="shop-page">
            <h1>Shop products</h1>

            <div className="search-container">
            <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}/>
            </div>
            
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