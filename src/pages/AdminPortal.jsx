import { useEffect, useState } from "react"

import ProductForm from "../components/ProductForm"
import { getProducts, deleteProduct } from "../services/API"
import useProducts from "../context/useProducts"
import "../styles/AdminPortal.css"
 
 function AdminPortal(){
    const {products, setProducts}= useProducts()
    const [editingProduct, setEditingProduct] = useState(null)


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
        <div className="admin-page">
            <h1>Admin Portal</h1> 

<div className="admin-form">
            <ProductForm 
            editingProduct={editingProduct}
            setEditingProduct={setEditingProduct}
            />
            </div>

<div className="manage-products">
            <h2>Manage Products</h2>
            {products.map((product) =>(
                <div key={product.id} className="admin-product-card">
                    <h3>{product.name}</h3>

<div className="admin-actions">
                    <button className="delete-btn" onClick = {() => handleDelete(product.id)}>Delete</button>
                    <button className="edit-btn" onClick={() => setEditingProduct(product)}> Edit</button>
                    </div>
                    </div>

            ))}
        </div>
        </div>
    )
}
export default AdminPortal