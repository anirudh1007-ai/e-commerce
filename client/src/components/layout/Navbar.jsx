import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Store } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuthStore();
  const totalItems = useCartStore((state) => state.totalItems());
  const navClass = ({ isActive }) => `text-sm font-medium ${isActive ? 'text-accent' : 'text-gray-600 hover:text-gray-900'}`;

  return (
    <header className="border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-gray-950">
          <Store className="text-accent" /> Codex Store
        </Link>
        <div className="flex flex-wrap items-center gap-4">
          <NavLink className={navClass} to="/products">Products</NavLink>
          <NavLink className={navClass} to="/orders">Orders</NavLink>
          {isAdmin() && <NavLink className={navClass} to="/admin">Admin</NavLink>}
          <NavLink className="relative rounded-full bg-gray-100 p-2 text-gray-700" to="/cart">
            <ShoppingCart size={19} />
            {totalItems > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-accent px-1.5 text-xs text-white">{totalItems}</span>}
          </NavLink>
          {user ? (
            <button className="btn-outline py-1.5" onClick={logout}>Logout {user.name}</button>
          ) : (
            <Link className="btn py-1.5" to="/login">Login</Link>
          )}
        </div>
      </nav>
    </header>
  );
}

