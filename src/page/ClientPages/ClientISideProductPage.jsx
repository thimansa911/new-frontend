import { useEffect, useState } from "react"
import axios from "axios"
import LoaderFunction from "../../components/loader"
import ProductCard from "../../components/ProductCard"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"

function ClientSideProductPage(){

    const [product, setProduct] = useState([]);
    const [isLoading, SetIsLoading] = useState(true);
    const navigate = useNavigate();
    const [query, setQuery] = useState("")

    useEffect(
        ()=>{
            if(isLoading){
                if(query && query.trim() !== ""){
                    axios.get(import.meta.env.VITE_BACKEND_URL+"/api/product/search/"+query
                      ).then((res)=>{
                        setProduct(res.data);
                        SetIsLoading(false)
                    })

                }else{
                axios.get(import.meta.env.VITE_BACKEND_URL+"/api/product/get",{
                    headers:{
                        Authorization:"Bearer "+localStorage.getItem("token")
                    }
                }).then(
                    (res)=>{
                        setProduct(res.data);
                        SetIsLoading(false);
                        }
                    ).catch(()=>{
                        toast.error("Your session has expired. Please log in again")
                        navigate("/login")
                    })
                }
            }
        },[isLoading]
    )

    return(
    <div className="w-full bg-gray-100 min-h-screen p-2 md:p-4">
        <div className="w-full h-30 flex justify-center items-center">
            <input type="text" placeholder="Search products..." value={query} onChange={(e)=>{
                setQuery(e.target.value)
                SetIsLoading(true)
                }} className="w-150 h-8 border border-bg-gray-600 rounded-lg p-2" />
        </div>
        {
            isLoading? <LoaderFunction/> : 
            <div className="w-full flex flex-wrap gap-4 sm:gap-6 justify-center items-center">
                {
                    product.map(
                        (product)=>{
                            return(
                                <ProductCard key={product.productId} product={product}/>
                            )
                        }
                    )
                }
            </div>
        }
    </div>
  )
}

export default ClientSideProductPage
