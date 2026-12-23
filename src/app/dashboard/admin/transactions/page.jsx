'use client';
import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try { const res = await api.get('/payments/all'); setTransactions(res.data || []); }
    catch { setTransactions([]); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchTransactions(); }, [fetchTransactions]);

  const totalRevenue = transactions.filter(t => t.status === 'Success').reduce((s, t) => s + t.amount, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Transactions</h1>

      <div className="bg-white rounded-xl p-5 mb-6 shadow-sm border border-gray-100">
        <p className="text-sm text-gray-500">Total Platform Revenue</p>
        <p className="text-3xl font-bold text-orange-600 mt-1">৳{totalRevenue.toLocaleString()}</p>
      </div>

      {loading ? <div className="animate-pulse h-64 bg-white rounded-xl"></div> : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-gray-500 border-b bg-gray-50">
              <tr><th className="p-4">Customer</th><th>Manager</th><th>Amount</th><th>Method</th><th>Status</th><th>Transaction ID</th><th>Date</th></tr>
            </thead>
            <tbody>
              {transactions.map(t => (
                <tr key={t._id} className="border-b last:border-0">
                  <td className="p-4 font-medium text-gray-900">{t.customer?.name}</td>
                  <td className="text-gray-600">{t.manager?.businessName || t.manager?.name}</td>
                  <td className="font-bold text-orange-600">৳{t.amount?.toLocaleString()}</td>
                  <td className="text-gray-600">{t.paymentMethod}</td>
                  <td><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.status === 'Success' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>{t.status}</span></td>
                  <td className="text-xs text-gray-500 font-mono">{t.transactionId?.slice(0, 20)}...</td>
                  <td className="text-gray-500">{new Date(t.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

