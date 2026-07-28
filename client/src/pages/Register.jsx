import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuthStore } from '../store/authStore';

export default function Register() {
  const { register, handleSubmit } = useForm();
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  async function onSubmit(values) {
    try {
      const { data } = await api.post('/auth/register', values);
      login(data.user, data.token);
      toast.success('Account created');
      navigate('/products');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    }
  }

  return (
    <form className="card mx-auto max-w-md space-y-4 p-6" onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-2xl font-black">Create account</h1>
      <input className="input" placeholder="Name" {...register('name', { required: true })} />
      <input className="input" placeholder="Email" {...register('email', { required: true })} />
      <input className="input" type="password" placeholder="Password" {...register('password', { required: true, minLength: 6 })} />
      <button className="btn w-full">Register</button>
      <p className="text-sm text-gray-500">Already registered? <Link className="text-accent" to="/login">Login</Link></p>
    </form>
  );
}

