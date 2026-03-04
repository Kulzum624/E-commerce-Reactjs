import { useLoaderData } from 'react-router-dom';
import day from 'dayjs';
import advancedFormat from 'dayjs/plugin/advancedFormat';
day.extend(advancedFormat);

const OrdersList = () => {
  const { orders, meta } = useLoaderData();

  return (
    <div className='mt-8 text-base-content'>
      <h4 className='orders-total-count'>
        total orders : {meta.pagination.total}
      </h4>
      <div className='orders-table-wrapper'>
        <table className='orders-table table-zebra'>
          {}
          <thead>
            <tr>
              <th className='orders-table-head-cell'>Name</th>
              <th className='orders-table-head-cell'>Address</th>
              <th className='orders-table-head-cell'>Products</th>
              <th className='orders-table-head-cell'>Cost</th>
              <th className='hidden sm:block orders-table-head-cell'>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const id = order.id;
              const { name, address, numItemsInCart, orderTotal, createdAt } =
                order.attributes;
              const date = day(createdAt).format('hh:mm a - MMM Do, YYYY');
              return (
                <tr key={id}>
                  <td>{name}</td>
                  <td>{address}</td>
                  <td>{numItemsInCart}</td>
                  <td>{orderTotal}</td>
                  <td className='hidden sm:block'>{date}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default OrdersList;
