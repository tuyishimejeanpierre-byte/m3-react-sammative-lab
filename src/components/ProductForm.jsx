import { useState } from "react";
import { addProduct } from "../services/API";

function ProductForm(){
    const[name, setName] = useState("")
     const[description, setDescription] = useState("")
      const[origi, setOrigin] = useState("")
       const[price, setPrice] = useState("")
        const[image, setImage] = useState("")

        async function handleSubmit(e){
            e.preventDefault()

            }
            try{
                await addProduct(newProduct)

                setName("")
                setDescription("")
                setOrigin("")
                setPrice("")
                setImage("")

                alert("Product added Successfully")
            }catch(error){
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