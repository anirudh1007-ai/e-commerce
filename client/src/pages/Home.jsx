import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-8 text-white md:p-14">
      <div className="max-w-2xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-100">React + Express + MySQL</p>
        <h1 className="text-4xl font-black md:text-6xl">Shop smarter with a full-stack store.</h1>
        <p className="mt-5 text-lg text-indigo-100">Browse products, manage a cart, checkout securely, and administer products and orders from one polished dashboard.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="rounded-md bg-white px-5 py-3 font-bold text-indigo-700" to="/products">Start shopping</Link>
          <Link className="rounded-md border border-white/40 px-5 py-3 font-bold text-white" to="/admin">Admin dashboard</Link>
        </div>
      </div>
    </section>
  );
}

