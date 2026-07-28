import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import OrderTable from '../../components/admin/OrderTable';
import Spinner from '../../components/common/Spinner';

export default function AdminOrders() {
  const [orders, setOrders] = useState(null);
  async function load() {
    const { data } = await api.get('/admin/orders');
    setOrders(data);
  }
  useEffect(() => { load(); }, []);
  async function updateStatus(id, status) {
    await api.patch(`/admin/orders/${id}/status`, { status });
    toast.success('Order updated');
    load();
  }
  if (!orders) return <Spinner />;
  return (
    <>
      <h1 className="mb-6 text-3xl font-black">All Orders</h1>
      <OrderTable orders={orders} onStatusChange={updateStatus} />
    </>
  );
}

