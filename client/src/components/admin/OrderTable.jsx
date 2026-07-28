import Badge from '../common/Badge';

const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function OrderTable({ orders, onStatusChange }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="p-3">Order</th>
            <th className="p-3">Customer</th>
            <th className="p-3">Total</th>
            <th className="p-3">Status</th>
            <th className="p-3">Date</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-t">
              <td className="p-3 font-semibold">#{order.id}</td>
              <td className="p-3">{order.user_name || order.user_email || 'You'}</td>
              <td className="p-3">₹{Number(order.total_amount).toFixed(2)}</td>
              <td className="p-3">
                {onStatusChange ? (
                  <select className="input w-36" value={order.status} onChange={(e) => onStatusChange(order.id, e.target.value)}>
                    {statuses.map((status) => <option key={status}>{status}</option>)}
                  </select>
                ) : <Badge>{order.status}</Badge>}
              </td>
              <td className="p-3">{new Date(order.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

