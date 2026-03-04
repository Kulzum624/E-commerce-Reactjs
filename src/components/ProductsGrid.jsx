import { Link, useLoaderData } from 'react-router-dom';
import { formatPrice } from '../utils';

const ProductsGrid = () => {
  const { products } = useLoaderData();

  return (
    <div className='products-grid-layout'>
      {products.map((product) => {
        const { title, price, image } = product.attributes;
        const dollarsAmount = formatPrice(price);
        return (
          <Link
            key={product.id}
            to={`/products/${product.id}`}
            className='product-card'
          >
            <figure className='product-card-img-wrapper'>
              <img
                src={image}
                alt={title}
                className='product-card-img'
              />
            </figure>
            <div className='product-card-body'>
              <h2 className='product-card-title'>{title}</h2>
              <span className='product-card-price'>{dollarsAmount}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
export default ProductsGrid;
