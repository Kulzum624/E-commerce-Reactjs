import { useSelector } from 'react-redux';
import { CartItemsList, SectionTitle, CartTotals } from '../components';
import { Link } from 'react-router-dom';

const Cart = () => {
  const user = useSelector((state) => state.userState.user);

  const numItemsInCart = useSelector((state) => state.cartState.numItemsInCart);

  if (numItemsInCart === 0) {
    return <SectionTitle text='Your cart is empty' />;
  }

  return (
    <>
      <SectionTitle text='Shopping Cart' />
      <div className='cart-layout-grid'>
        <div className='cart-items-column'>
          <CartItemsList />
        </div>
        <div className='cart-totals-column'>
          <CartTotals />
          {user ? (
            <Link to='/checkout' className='btn btn-primary checkout-btn uppercase'>
              proceed to checkout
            </Link>
          ) : (
            <Link to='/login' className='btn btn-primary checkout-btn uppercase'>
              please login
            </Link>
          )}
        </div>
      </div>
    </>
  );
};
export default Cart;
