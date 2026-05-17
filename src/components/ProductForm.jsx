import { useState, useEffect } from "react";
import { addProduct, updateProduct} from "../services/API";

function ProductForm({editingProduct, setEditingProduct}){
    const[name, setName] = useState("")
     const[description, setDescription] = useState("")
      const[origi, setOrigin] = useState("")
       const[price, setPrice] = useState("")
        const[image, setImage] = useState("")

        useEffect(() =>{
            if(editingProduct){
                setName(editingProduct.name)
                setDescription(editingProduct.description)
                setOrigin(editingProduct.origin)
                setPrice(editingProduct.price)
                setImage(editingProduct.image)
            }

        },[editingProduct])

        async function handleSubmit(e){
            e.preventDefault()

            const productData = {
                name,
                description,
                origin,
                price,
                image,
            }
            try{
                if(editingProduct){
                await updateProduct(editingProduct.id, productData)

               

                alert("Product updated Successfully")
                setEditingProduct(null)
            }else{
                await addProduct(productData)

                alert("Product Added Successfully")
            } 
             setName("")
                setDescription("")
                setOrigin("")
                setPrice("")
                setImage("")
        } catch(error){
console.error(error)
            }
        }
    return(
    
<form onSubmit={handleSubmit}>
    <input 
    type="text"
    placeholder="Coffee Name"
    value={name}
    onChange={(e) => setName(e.target.value)} 
    />
    <input 
    type="text"
    placeholder="description"
    value={description}
    onChange={(e) => setDescription(e.target.value)} 
    />
    <input 
    type="text"
    placeholder="origin"
    value={origin}
    onChange={(e) => setOrigin(e.target.value)} 
    />
    <input 
    type="number"
    placeholder="price"
    value={price}
    onChange={(e) => setPrice(e.target.value)} 
    />
    <input 
    type="text"
    placeholder="image URL"
    value={image}
    onChange={(e) => setImage(e.target.value)} 
    />

    <button type="submit">Add Product</button>
</form>
        
    )
}

export default ProductForm