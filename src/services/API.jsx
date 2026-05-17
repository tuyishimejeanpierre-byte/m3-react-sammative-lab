const BASE_URL = "http://localhost:3001/Products"

export async function getProducts(){
    const response = await fetch(BASE_URL);

    if(!response.ok){
throw new error("failed to fetch products")
    }
    return response.json()
}
export async function addProduct(product){
    const response = await fetch(BASE_URL,{
        method: "POST",
        headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
    })
    if(!response.ok){
        throw new error("Failed to add product")
    }
    return response.json()
}
export async function deleteProduct(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",

    })
    if(!response.ok){
        throw new error("Failed to delete product")
    }
}
export async function updatedProduct(id, updatedProduct){
    const response = await fetch (`${BASE_URL}/${id}`, {
        method:"PATCH",
         headers:{
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProduct),
    })
    if(!response.ok){
        throw new error("Failed to update product")
    }
    return response.json()
    
}