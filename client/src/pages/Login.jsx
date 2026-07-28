import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuthStore } from '../store/authStore';

export default function Login() {
  const { register, handleSubmit } = useForm({ defaultValues: { email: 'admin@store.com', password: 'admin123' } });
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  async function onSubmit(values) {
    try {
      const { data } = await api.post('/auth/login', values);
      login(data.user, data.token);
      toast.success('Welcome back');
      navigate(data.user.role === 'admin' ? '/admin' : '/products');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    }
  }

  return (
    <form className="card mx-auto max-w-md space-y-4 p-6" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-black">Login</h1>
      <input className="input" placeholder="Email" {...register('email', { required: true })} />
      <input className="input" type="password" placeholder="Password" {...register('password', { required: true })} />
      <button className="btn w-full">Login</button>
      <p className="text-sm text-gray-500">No account? <Link className="text-accent" to="/register">Register</Link></p>
    </form>
  );
}

