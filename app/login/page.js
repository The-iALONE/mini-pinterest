'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { validateUserCredentials } from '@/app/_lib/actions';

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData(e.target);
    const result = await validateUserCredentials(formData);
    if (!result.valid) {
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

    setLoading(false);
    if (signInRes?.error) {
      setError('Login failed unexpectedly');
    } else {
      router.replace('/');
      router.refresh();
    }
  };

  return (
    <div style={{backgroundImage: `url("...")`}} className="max-w-md mx-auto mt-20 p-6 bg-neutral-500/50 backdrop-blur-md rounded shadow">
      <h1 className="text-2xl font-bold mb-4 text-navy-50">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex max-w-80 w-full sm:w-96 flex-col space-y-4 bg-navy-900/50 p-4 rounded-md">
          <input name="username" type="text" placeholder="username" className="w-full border p-2 rounded text-navy-50" required />
          <input name="password" type="password" placeholder="password" className="w-full border p-2 rounded text-navy-50" required />
        </div>
        {error && <p className="bg-navy-900 p-2 rounded-md text-red-500">{error}</p>}
        <button type="submit" disabled={loading} className="w-full bg-navy-700 text-navy-50 p-2 rounded">
          {loading ? 'Checking...' : 'Login'}
        </button>
        <p className="mt-4 text-center text-navy-50">
          Don`t have an account?
          <Link href="/register" className="text-blue-600 bg-navy-900/45 rounded-md pr-1 pl-0 pb-1 ml-1"> create one</Link>
        </p>
      </form>
    </div>
  );
}