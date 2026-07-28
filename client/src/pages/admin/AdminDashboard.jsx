import { useEffect, useState } from 'react';
import api from '../../api/axios';
import OrderTable from '../../components/admin/OrderTable';
import Spinner from '../../components/common/Spinner';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    api.get('/admin/stats').then(({ data }) => setStats(data));
  }, []);
  if (!stats) return <Spinner />;
  const cards = [
    ['Revenue', `₹${Number(stats.revenue).toFixed(2)}`],
    ['Orders', stats.orders],
    ['Users', stats.users],
    ['Products', stats.products],
  ];
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-black">Admin Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value]) => <div className="card p-5" key={label}><p className="text-sm text-gray-500">{label}</p><p className="text-2xl font-black">{value}</p></div>)}
      </div>
      <h2 className="text-xl font-bold">Recent orders</h2>
      <OrderTable orders={stats.recentOrders} />
    </div>
  );
}

