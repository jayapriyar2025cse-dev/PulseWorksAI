import { useEffect, useState } from "react";
import Header from "./Header";

function Gallery(){
    let[gal,setGal] = useState([])
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/photos?_start=0&_limit=100")
        .then((data)=>{
            return data.json();
        })
        .then((res)=>{
            setGal(res);
            console.log(res)
        })
        .catch((err)=>{
          console.log(err);
        } )
    },[])
    console.log(gal)
    return(
    <>
    <Header/>
    <h1>Gallery</h1>
    {
        <div className="gal">{
        gal.map((ele,ind,arr)=>{
                 return(
                    <>
                    <div className="galbox">
                        <img className="pic" src={ele.thumbnailUrl} />
                        <h3 className="pictitle">{ele.title}</h3> 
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
export default Gallery;