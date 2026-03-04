import { useLoaderData, Link } from 'react-router-dom';
import { formatPrice, customFetch, generateAmountOptions } from '../utils';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../features/cart/cartSlice';

const singleProductQuery = (id) => {
  return {
    queryKey: ['singleProduct', id],
    queryFn: () => customFetch(`/products/${id}`),
  };
};

export const loader =
  (queryClient) =>
  async ({ params }) => {
    const response = await queryClient.ensureQueryData(
      singleProductQuery(params.id)
    );
    return { product: response.data.data };
  };

const SingleProduct = () => {
  const { product } = useLoaderData();
  const { image, title, price, description, colors, company } =
    product.attributes;
  const dollarsAmount = formatPrice(price);
  const [productColor, setProductColor] = useState(colors[0]);
  const [amount, setAmount] = useState(1);

  const handleAmount = (e) => {
    setAmount(parseInt(e.target.value));
  };

  const dispatch = useDispatch();

  const cartProduct = {
    cartID: product.id + productColor,
    productID: product.id,
    image,
    title,
    price,
    company,
    productColor,
    amount,
  };

  const addToCart = () => {
    dispatch(addItem({ product: cartProduct }));
  };

  return (
    <section>
      {}
      <div className='breadcrumb-container'>
        <Link to='/' className='link link-hover'>Home</Link>
        <span>/</span>
        <Link to='/products' className='link link-hover'>Products</Link>
      </div>
      
      {}
      <div className='single-product-layout'>
        {}
        <img
          src={image}
          alt={title}
          className='product-img-large'
        />
        {}
        <div>
          <h1 className='product-title'>{title}</h1>
          <h4 className='product-company'>
            {company}
          </h4>
          <p className='product-price'>{dollarsAmount}</p>
          <p className='product-description'>{description}</p>
          
          {}
          <div className='mt-6'>
            <h4 className='product-colors-title'>
              colors
            </h4>
            <div className='product-colors-list'>
              {colors.map((color) => {
                return (
                  <button
                    key={color}
                    type='button'
                    className={`color-badge ${
                      color === productColor ? 'color-badge-active' : ''
                    }`}
                    style={{ backgroundColor: color }}
                    onClick={() => setProductColor(color)}
                  ></button>
                );
              })}
            </div>
          </div>
          
          {}
          <div className='product-amount-control'>
            <label className='label' htmlFor='amount'>
              <h4 className='product-colors-title'>
                amount
              </h4>
            </label>
            <select
              className='select select-bordered select-md w-full'
              id='amount'
              value={amount}
              onChange={handleAmount}
            >
              {generateAmountOptions(20)}
            </select>
          </div>
          
          {}
          <div className='product-add-btn-wrapper'>
            <button className='btn btn-primary btn-md uppercase' onClick={addToCart}>
              Add to bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default SingleProduct;
