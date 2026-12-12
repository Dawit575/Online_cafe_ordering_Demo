
import './MenuItem.css';

function MenuItem({ item }) {
  return (
    <div className="menu-item">

      <img
        src={item.image}
        alt={item.name}
        className="menu-item-image"
      />

      <h2 className="category-name">{item.name}</h2>

      <h3 className="category">{item.category}</h3>

      <p className="categroy-price">
        {item.price} ETB
      </p>

      <button
        className="add-cart-btn"
        disabled={!item.available}
      >
        {item.available ? "Add to Cart" : "Item is not available"}
      </button>

    </div>
  );
}

export default MenuItem;