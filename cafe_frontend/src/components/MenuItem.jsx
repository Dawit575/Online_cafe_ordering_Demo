
import './MenuItem.css';

function MenuItem({ item }) {
    return (
        <div className="menu_item">
            <h3 className="item_name">{item.name}</h3>

            <h4 className="item_category">{item.category}</h4>

            <p className="item_price">{item.price} ETB</p>

            <button
                className="item_add-btn"
                disabled={!item.available}
            >
                {item.available ? "Add to Cart" : "Unavailable"}
            </button>
        </div>
    );
}

export default MenuItem;
