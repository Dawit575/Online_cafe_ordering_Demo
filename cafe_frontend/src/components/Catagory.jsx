
import './Catagory.css';

function Catagory({ categories, selected, onSelect }) {
    return (
        <div className="category_container">
            {categories.map((cat) => (
                <button
                    key={cat}
                    className={
                        cat === selected
                            ? "Active-btn"
                            : "Non-Active-btn"
                    }
                    onClick={() => onSelect(cat)}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}

export default Catagory;
