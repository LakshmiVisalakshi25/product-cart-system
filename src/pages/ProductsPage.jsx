import { products } from '../data/products';
import { useCart } from '../context/CartContext';

function ProductsPage() {
  const { addToCart, cartCount } = useCart();

  return (
    <div>
      <h1>Products</h1>

      <div>
        Cart Count:
        <span data-testid="cart-count">
          {cartCount}
        </span>
      </div>

      {products.map((product) => (
        <div
          key={product.id}
          data-testid={`product-card-${product.id}`}
        >
          <h3 data-testid={`product-name-${product.id}`}>
            {product.name}
          </h3>

          <p data-testid={`product-price-${product.id}`}>
            ${product.price.toFixed(2)}
          </p>

          <button
            data-testid={`add-to-cart-${product.id}`}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProductsPage;