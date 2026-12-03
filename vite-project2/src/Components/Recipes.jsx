import React, { useEffect, useState } from 'react'
import Header from './Header';

function Recipes() {
    let [food,setFood] =useState([]);
    useEffect(()=>{
        fetch("https://dummyjson.com/recipes")
        .then((data)=>{
           return data.json();
        })
        .then((res)=>{
            console.log(res.recipes)
            setFood(res.recipes)
        })
        .catch((err)=>{
            console.log(err)
        })
    },[])
     console.log(food)
  return (
      <>
      <Header/>
        <h1>Recipes</h1>
        {
            <div className="food">{
            food.map((ele,ind,arr)=>{
                 return(
                    <>
                    
                     <div className="foodbox">
                        <h2 className="name">{ele.name}</h2>
                        <img className="images"src={ele.image} alt="" />
                        <h3> Rating: {ele.rating}</h3>
                        <h4>Meat Type : {ele.mealType}</h4>
                        <h4>Preparation Time(min) :{ele.prepTimeMinutes}</h4>
                        <h4>Cuisine : {ele.cuisine}</h4>
                        <h4>Difficulty Level: {ele.difficulty}</h4>
                        <h4>Servings : {ele.servings}</h4>
                        <h4>Review Count : {ele.reviewCount}</h4>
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

export default Recipes;