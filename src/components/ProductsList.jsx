import { Link, useLoaderData } from 'react-router-dom';
import { formatPrice } from '../utils';

const ProductsList = () => {
  const { products } = useLoaderData();

  return (
    <div className='mt-12 grid gap-y-8'>
      {products.map((product) => {
        const { title, price, image, company } = product.attributes;
        const dollarsAmount = formatPrice(price);
        return (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className='product-card-list group'
          >
            <img
              src={image}
              alt={title}
              className='cart-item-img sm:h-32 sm:w-32 object-cover group-hover:scale-105 transition duration-300'
            />
            <div className='product-list-info'>
              <h3 className='product-list-title'>{title}</h3>
              <h4 className='product-list-company'>
                {company}
              </h4>
            </div>
            <p className='product-list-price'>
              {dollarsAmount}
            </p>
          </Link>
        );
      })}
    </div>
  );
};
export default ProductsList;
