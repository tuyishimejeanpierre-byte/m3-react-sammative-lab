const BASE_URL = "http://localhost:3001/Products"

export async function getProducts(){
    const response = await fetch(BASE_URL);

    if(!response.ok){
throw new Error("failed to fetch products")
    }
    return response.json()
}