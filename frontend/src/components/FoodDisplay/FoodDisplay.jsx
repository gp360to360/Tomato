// import React from 'react'
// import StoreContextProvider from '../../context/StoreContext'
import './FoodDisplay.css'
import { useContext } from 'react'
import { StoreContext } from '../../context/StoreContext'
import FoodItem from '../FoodItem/FoodItem'
const FoodDisplay= ({category}) =>{
    const {food_list} = useContext(StoreContext)
    // console.log(food_list)
  return (
    
    // <div>FoodDisplay</div>
    <div className="food-display" id="food-display">
        <h2>Top Dishesh near you</h2>
        <div className="food-display-list">
            {food_list.map((item, index) => {
                if(category==="All" && category!==item.food_category){

                    return <FoodItem key={index} image={item.image} name={item.name} description={item.description} price={item.price} id={item._id}/>
                }
            })}
        </div>
    </div>
  )
}

export default FoodDisplay