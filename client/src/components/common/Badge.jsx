const tones = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  shipped: 'bg-violet-100 text-violet-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
};

export default function Badge({ children }) {
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[children] || 'bg-gray-100 text-gray-700'}`}>{children}</span>;
}

