'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { registerUser } from '@/app/_lib/actions';

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(e.target);
    const result = await registerUser(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    const username = formData.get('username');
    const password = formData.get('password');

    const signInRes = await signIn('credentials', {
      username,
      password,
      redirect: false,
    });

    if (signInRes?.error) {
      router.push('/login?registered=true');
    } else {
      router.push('/');
    }
  };

  return (
    <div
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
      }}
      className="max-w-md mx-auto mt-20 p-6 bg-neutral-500/50 backdrop-blur-md rounded shadow"
    >
      <h1 className="text-2xl font-bold mb-4 text-navy-50">Sign Up</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex max-w-80 w-full sm:w-96 flex-col space-y-4 bg-navy-900/50 p-4 rounded-md">
          <input
            name="username"
            type="text"
            placeholder="username"
            className="w-full border p-2 rounded text-navy-50"
            required
          />
          <input
            name="fullName"
            type="text"
            placeholder="fullName"
            className="w-full border p-2 rounded text-navy-50"
          />
          <input
            name="password"
            type="password"
            placeholder="password"
            className="w-full border p-2 rounded text-navy-50"
            required
          />
        </div>
        {error && <p className="bg-navy-900 p-2 rounded-md text-red-500">{error}</p>}
        <button
          type="submit"
          className="w-full bg-navy-700 text-white p-2 rounded"
          disabled={loading}
        >
          {loading ? 'signing up...' : 'Sign Up'}
        </button>
      </form>
    </div>
  );
}