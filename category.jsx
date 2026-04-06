import React, {useState} from 'react'
import { menu_list } from '../assets/assets'

const Category = () => {

    const [category, setCategory] = useState(menu_list)
    console.log(category)

  return (
    <div>
       <h1>Our Menu Card</h1>
       <p>Ice cream menus typically feature a diverse selection of frozen dairy desserts, ranging from classic flavors to elaborate, mix-in-focused creations, often categorized by type (scoops, sundaes, stone-mixed, or shakes).</p>

        <div className="category-container">
            {category.map((item, index)=>{
                return(
                    <div key={index} className="category-item">
                        <img src={item.menu_image} alt={item.menu_name} />
                        <h3>{item.menu_name}</h3>
                    </div>
                )
            })}
        </div>


    </div>
  )
}

export default Category