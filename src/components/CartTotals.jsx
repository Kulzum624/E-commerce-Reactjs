import { useSelector } from 'react-redux';
import { formatPrice } from '../utils';

const CartTotals = () => {
  const { cartTotal, shipping, tax, orderTotal } = useSelector(
    (state) => state.cartState
  );

  return (
    <div className='cart-totals-container'>
      <div className='cart-totals-list'>
        {}
        <p className='cart-total-row'>
          <span>Subtotal</span>
          <span className='cart-total-value'>{formatPrice(cartTotal)}</span>
        </p>
        {}
        <p className='cart-total-row'>
          <span>Shipping</span>
          <span className='cart-total-value'>{formatPrice(shipping)}</span>
        </p>
        {}
        <p className='cart-total-row'>
          <span>Tax</span>
          <span className='cart-total-value'>{formatPrice(tax)}</span>
        </p>
        {}
        <p className='cart-total-final'>
          <span>Order Total</span>
          <span className='cart-total-value'>{formatPrice(orderTotal)}</span>
        </p>
      </div>
    </div>
  );
};
export default CartTotals;
