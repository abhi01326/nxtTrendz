// Write your code here
import CartContext from '../../context/CartContext'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const totalCartVal = cartList.reduce(
        (acc, x) => acc + x.price * x.quantity,
        0,
      )
      return (
        <div className="card-container">
          <h1>
            Order Total Rs{' '}
            <span className="total-cart-value">{totalCartVal}</span>
          </h1>
          <p>{cartList.length} items in cart</p>
          <button type="button" className="checkout-btn">
            Checkout
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
