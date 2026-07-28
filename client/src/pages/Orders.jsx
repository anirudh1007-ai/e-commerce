import { useEffect, useState } from 'react';
import api from '../api/axios';
import OrderTable from '../components/admin/OrderTable';
import Spinner from '../components/common/Spinner';

export default function Orders() {
  const [orders, setOrders] = useState(null);
  useEffect(() => {
    api.get('/orders').then(({ data }) => setOrders(data));
  }, []);
  if (!orders) return <Spinner />;
  return (
    <>
      <h1 className="mb-6 text-3xl font-black">My Orders</h1>
      <OrderTable orders={orders} />
    </>
  );
}

