import { formatPrice, generateAmountOptions } from '../utils';
import { removeItem, editItem } from '../features/cart/cartSlice';
import { useDispatch } from 'react-redux';

const CartItem = ({ cartItem }) => {
  const dispatch = useDispatch();

  const { cartID, title, price, image, amount, company, productColor } =
    cartItem;

  const removeItemFromTheCart = () => {
    dispatch(removeItem({ cartID }));
  };
  const handleAmount = (e) => {
    dispatch(editItem({ cartID, amount: parseInt(e.target.value) }));
  };

  return (
    <article
      key={cartID}
      className='cart-item'
    >
      {}
      <img
        src={image}
        alt={title}
        className='cart-item-img'
      />
      {}
      <div className='cart-item-info'>
        {}
        <h3 className='cart-item-title'>{title}</h3>
        {}
        <h4 className='cart-item-company'>
          {company}
        </h4>
        {}
        <p className='cart-item-color-container'>
          color :
          <span
            className='cart-item-color-badge'
            style={{ backgroundColor: productColor }}
          ></span>
        </p>
      </div>
      <div className='cart-item-amount-wrapper'>
        {}
        <div className='form-control max-w-xs'>
          <label htmlFor={`amount-${cartID}`} className='label p-0'>
            <span className='label-text'>Amount</span>
          </label>
          <select
            name='amount'
            id={`amount-${cartID}`}
            className='mt-2 select select-bordered select-sm w-16'
            value={amount}
            onChange={handleAmount}
          >
            {generateAmountOptions(amount + 5)}
          </select>
        </div>
        {}
        <button
          className='cart-item-remove-btn'
          onClick={removeItemFromTheCart}
        >
          remove
        </button>
      </div>

      {}
      <p className='cart-item-price'>{formatPrice(price)}</p>
    </article>
  );
};
export default CartItem;
