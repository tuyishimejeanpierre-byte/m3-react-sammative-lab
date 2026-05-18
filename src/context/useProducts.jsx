import { useEffect,useState } from "react";
import { getProducts } from "../services/API";

function useProducts(){
    const[products, setProducts] = useState([])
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
    },[])

    return{ products, setProducts}
}

export default useProducts