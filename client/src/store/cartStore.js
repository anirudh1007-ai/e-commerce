import { create } from 'zustand';

const savedItems = JSON.parse(localStorage.getItem('cart') || '[]');

export const useCartStore = create((set, get) => ({
  items: savedItems,
  persist: (items) => {
    localStorage.setItem('cart', JSON.stringify(items));
    set({ items });
  },
  addItem: (product, qty = 1) => {
    const items = [...get().items];
    const existing = items.find((item) => item.id === product.id);
    if (existing) existing.quantity += qty;
    else items.push({ ...product, quantity: qty });
    get().persist(items);
  },
  removeItem: (id) => get().persist(get().items.filter((item) => item.id !== id)),
  updateQty: (id, quantity) => get().persist(get().items.map((item) => item.id === id ? { ...item, quantity } : item).filter((item) => item.quantity > 0)),
  clearCart: () => get().persist([]),
  totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
  totalPrice: () => get().items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0),
}));

