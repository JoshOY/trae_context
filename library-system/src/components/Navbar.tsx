'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    router.push('/login');
  };

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link href="/books" className="text-xl font-bold">Library System</Link>
        <div className="flex gap-4 items-center">
          <Link href="/books" className="hover:underline">Books</Link>
          {user ? (
            <>
              <Link href="/dashboard" className="hover:underline">Dashboard</Link>
              <button onClick={handleLogout} className="bg-blue-700 px-3 py-1 rounded hover:bg-blue-800">
                Logout ({user.username})
              </button>
            </>
          ) : (
            <Link href="/login" className="bg-white text-blue-600 px-4 py-1 rounded font-semibold hover:bg-gray-100">
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
