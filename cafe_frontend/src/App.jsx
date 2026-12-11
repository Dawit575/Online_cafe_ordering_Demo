
import MenuList from './components/MenuList/MenuList';
import Catagory from "./components/Category/Catagory.jsx";
import { menu } from "./data/menu.js";
import { useState } from "react";

function App() {

  const [selected,setSelected] = useState("All");

     const categories = [
    "All",
    ...new Set(menu.map((item) => item.category))
  ];

  const filtedItem = selected === "All" ? menu : menu.filter((item) => item.category === selected)
  return (
    <main className='app-container'>

      <h1>Online Cafe Ordering System</h1>
      <Catagory categories={categories} selected={selected} onSelected={setSelected}/>
      <MenuList item={filtedItem}/>

    </main>
  )
}

export default App;
