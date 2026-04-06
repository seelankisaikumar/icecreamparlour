import React from 'react'
import {foodlist} from '../assets/assets4'

const FoodList = () => {
    const [itemslist, setItemslist] = React.useState(foodlist)
    console.log(itemslist)
  return (
    <div >
        <h1 className="foodlist-title">Our Food Items</h1>
        <div className="foodlist-container">
            {itemslist.map((item, index) => (
            <div key={index} className="food-item">
                <img src={item.image} alt={item.name} />
                <h2>{item.name}</h2>
                <p>{item.description}</p>
                <p className="price">Price: ${item.price}</p>
            </div>
        ))}
        </div>
    </div>
  )
}

export default FoodList