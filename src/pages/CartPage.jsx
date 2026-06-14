import { useCart } from '../context/CartContext';

function CartPage() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    cartCount,
    totalPrice,
  } = useCart();

  return (
    <div>
      <h1>Shopping Cart</h1>

      <div>
        Cart Count:
        <span data-testid="cart-count">
          {cartCount}
        </span>
      </div>

      {cart.length === 0 ? (
        <p data-testid="cart-empty-message">
          Your cart is empty
        </p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              data-testid={`cart-item-${item.id}`}
            >
              <h3 data-testid={`cart-item-name-${item.id}`}>
                {item.name}
              </h3>

              <p data-testid={`cart-item-price-${item.id}`}>
                ${item.price.toFixed(2)}
              </p>

              <span
                data-testid={`cart-item-quantity-${item.id}`}
              >
                {item.quantity}
              </span>

              <button
                data-testid={`increase-quantity-${item.id}`}
                onClick={() =>
                  increaseQuantity(item.id)
                }
              >
                +
              </button>

              <button
                data-testid={`decrease-quantity-${item.id}`}
                onClick={() =>
                  decreaseQuantity(item.id)
                }
              >
                -
              </button>

              <button
                data-testid={`remove-item-${item.id}`}
                onClick={() => removeItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2 data-testid="cart-total">
            ${totalPrice.toFixed(2)}
          </h2>
        </>
      )}
    </div>
  );
}

export default CartPage;