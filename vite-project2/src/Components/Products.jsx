import { useEffect, useState } from "react";
import Header from "./Header";
function Products(){
    let[prod,setProd]=useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/products")
        .then((data)=>{
           return data.json();
        })
        .then((res)=>{
            setProd(res.products);
            console.log(res.products)
        })
        .catch(( err)=>{
           console.log(err)
        })
    },[])
    console.log(prod)
    return(
        <>
        <Header/>
        <h1>Products</h1>
        {
            <div className="pro">{
        prod.map((ele,ind,arr)=>{
                 return(
                    <>
                    <div className="probox">
                        <img src={ele.images} />
                        <h2>{ele.title}</h2> 
                        <h3>Brand:{ele.brand}</h3>
                        <h3>Category:{ele.category}</h3>
                        <h3>Availabilit status:{ele.availabilityStatus}</h3>
                        <h3>Price : {ele.price}</h3>
                        <h3>RATING :{ele.rating}</h3>
                        <h3>Stock : {ele.stock}</h3>
                        
                    </div>
           
                    </>
                 )
            })
        }
        </div>
        }
        </>
    )
}
export default Products;