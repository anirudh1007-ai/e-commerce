import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="card mx-auto max-w-md p-8 text-center">
      <h1 className="text-3xl font-black">Page not found</h1>
      <Link className="btn mt-5" to="/">Go home</Link>
    </div>
  );
}

