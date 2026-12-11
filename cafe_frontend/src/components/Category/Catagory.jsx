
import './Catagory.css';

function Catagory({categories,selected,onSelected}) {
    
  return (
    <div className='category-container'>
        {
            categories.map((cat) => (
                <button 
                  key={cat}
                  onClick={() => onSelected(cat)}
                  className= {cat === selected ? "category-active-btn" : "non-active-btn"}
                >{cat}</button>
            ))
        }
    </div>
  )
}

export default Catagory;
