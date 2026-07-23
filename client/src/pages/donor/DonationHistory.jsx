import React from 'react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import StatusBadge from '../../components/ui/StatusBadge';

const MOCK_HISTORY = [
  { id: 1, food: 'Mixed Veg Curry', category: 'Cooked Meals', qty: '10 kg', ngo: 'Hope Foundation', status: 'Completed', date: '2023-10-25' },
  { id: 2, food: 'Fresh Apples', category: 'Fruits', qty: '5 kg', ngo: 'Pending', status: 'Posted', date: '2023-10-26' },
  { id: 3, food: 'Breads & Pastries', category: 'Bakery Items', qty: '8 kg', ngo: 'Food for All', status: 'Accepted', date: '2023-10-27' },
];

export default function DonationHistory() {
  return (
    <DashboardLayout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Donation History</h1>
          <Button variant="outline" id="btn-export">Export to CSV</Button>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="p-4 font-medium">Food Name</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Qty</th>
                  <th className="p-4 font-medium">NGO</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                  <th className="p-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_HISTORY.map(item => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50">
                    <td className="p-4 font-medium text-gray-800">{item.food}</td>
                    <td className="p-4"><Badge variant="outline">{item.category}</Badge></td>
                    <td className="p-4 text-gray-600">{item.qty}</td>
                    <td className="p-4 text-gray-600">{item.ngo}</td>
                    <td className="p-4"><StatusBadge status={item.status} /></td>
                    <td className="p-4 text-gray-500 text-sm">{item.date}</td>
                    <td className="p-4"><Button variant="ghost" className="text-blue-600 text-sm" id={`btn-view-${item.id}`}>View</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
