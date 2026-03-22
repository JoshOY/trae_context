'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [records, setRecords] = useState([]);
  const [user, setUser] = useState<any>(null);

  const fetchRecords = async () => {
    const token = localStorage.getItem('token');
    if (!token) return router.push('/login');
    
    const res = await fetch('/api/borrow', {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    const data = await res.json();
    if (res.ok) setRecords(data);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
      fetchRecords();
    }
  }, []);

  const handleReturn = async (recordId: number) => {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/return', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ record_id: recordId })
    });
    const data = await res.json();
    if (!res.ok) alert(data.error);
    else {
      alert(`Book returned successfully! ${data.fine_amount > 0 ? `Fine applied: $${data.fine_amount}` : ''}`);
      fetchRecords();
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        {user.role === 'ADMIN' ? 'All Borrow Records' : 'My Borrowed Books'}
      </h1>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">Book</th>
              {user.role === 'ADMIN' && <th className="p-4">User</th>}
              <th className="p-4">Borrow Date</th>
              <th className="p-4">Due Date</th>
              <th className="p-4">Status</th>
              <th className="p-4">Fine</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record: any) => (
              <tr key={record.id} className="border-t">
                <td className="p-4 font-semibold">{record.book.title}</td>
                {user.role === 'ADMIN' && <td className="p-4">{record.user.username}</td>}
                <td className="p-4">{new Date(record.borrow_date).toLocaleDateString()}</td>
                <td className="p-4 text-red-600">{new Date(record.due_date).toLocaleDateString()}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold ${
                    record.status === 'BORROWED' ? 'bg-blue-100 text-blue-800' :
                    record.status === 'RETURNED' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {record.status}
                  </span>
                </td>
                <td className="p-4">${record.fine_amount}</td>
                <td className="p-4">
                  {record.status === 'BORROWED' && (
                    <button
                      onClick={() => handleReturn(record.id)}
                      className="bg-indigo-600 text-white px-3 py-1 rounded hover:bg-indigo-700 text-sm"
                    >
                      Return
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {records.length === 0 && <p className="p-4 text-center text-gray-500">No records found.</p>}
      </div>
    </div>
  );
}
