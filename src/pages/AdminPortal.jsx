import { useEffect, useState } from "react"

import ProductForm from "../components/ProductForm"
import { getProducts, deleteProduct } from "../services/API"
 
 function AdminPortal(){
    const[products, setProducts] = useState([])
    const [editingProduct, setEditingProduct] = useState(null)

    useEffect(() =>{
        async function loadProducts() {
            try{
                const data = await getProducts()
                setProducts(data)
            }catch(error){
console.error(error)
            }
        }
        loadProducts()
    }, [])

    async function handleDelete(id) {
        try{
            await deleteProduct(id)
            const updatedProducts = products.filter((product) => product.id !== id)
            
            setProducts(updatedProducts)
        }catch(error){
console.error(error)
        }
    }
    return(
        <div>
            <h1>Admin Portal</h1> 

            <ProductForm 
            editingProduct={editingProduct}
            setEditingProduct={setEditingProduct}
            />

            <h2>Manage Products</h2>
            {products.map((product) =>(
                <div key={product.id}>
                    <h3>{product.name}</h3>

                    <button onClick = {() => handleDelete(product.id)}>Delete</button>
                    <button onClick={() => setEditingProduct(product)}> Edit</button>
                    </div>

            ))}
        </div>
    )
}
export default AdminPortal