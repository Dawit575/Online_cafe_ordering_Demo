//import React from 'react'
import './MenuList.css';
import MenuItem from "./MenuItem"

function MenuList({item}) {
      if(item.length === 0){
        return <p className='empty_item_list'>Item is not found</p>
      }
  return(
      <div  className='item_list'>
        {
          item.map((i) => (
            <div key={i.id}>
                <MenuItem item={i}/>
            </div>
          ))
        }
      </div>
  )
}

export default MenuList