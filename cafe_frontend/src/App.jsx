//import React from 'react'
import MenuList from './components/MenuList';
import {menu} from "./data/menu.js";
import Catagory from './components/Catagory.jsx';
import { useState } from 'react';

const categories = ["All", ...new Set(menu.map((item)=>item.category))];

function App() {

  const [category,setCategory] = useState("All");

  const filtered = 
      category === "All"? menu : menu.filter((item) => item.category === item);

  return (
    <main>
    <h1>Injibara University Menu Item Catalog</h1>

    <Catagory categories={categories} selected={category} onSelect={setCategory}/>
   
    <MenuList item={filtered}/>

    </main>
    
  )
}

export default App