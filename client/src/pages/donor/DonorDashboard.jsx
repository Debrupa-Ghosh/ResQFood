import React from 'react';
import { Package, Clock, CheckCircle, Utensils, Shield, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MetricCard from '../../components/ui/MetricCard';
import TrendLineChart from '../../components/charts/TrendLineChart';
import DonationBarChart from '../../components/charts/DonationBarChart';
import StatusDonutChart from '../../components/charts/StatusDonutChart';
import CategoryPieChart from '../../components/charts/CategoryPieChart';
import StatusBadge from '../../components/ui/StatusBadge';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const MOCK_KPI = [
  { title: 'Total Donations', value: '142', icon: Package, color: 'text-emerald-600', trend: 12 },
  { title: 'Active Donations', value: '5', icon: Clock, color: 'text-blue-600', trend: -2 },
  { title: 'Completed', value: '130', icon: CheckCircle, color: 'text-teal-600', trend: 15 },
  { title: 'Meals Donated', value: '4,250', icon: Utensils, color: 'text-orange-500', trend: 8 },
  { title: 'Reliability Score', value: '98%', icon: Shield, color: 'text-yellow-500', trend: 2 },
  { title: 'Food Waste Saved', value: '1,200 kg', icon: Leaf, color: 'text-emerald-500', trend: 20 },
];

const MOCK_RECENT = [
  { id: 1, food: 'Mixed Veg Curry', category: 'Cooked Meals', qty: '10 kg', ngo: 'Hope Foundation', status: 'Completed', date: '2023-10-25' },
  { id: 2, food: 'Fresh Apples', category: 'Fruits', qty: '5 kg', ngo: 'Pending', status: 'Posted', date: '2023-10-26' },
];

export default function DonorDashboard() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">Donor Dashboard</h1>
          <div className="flex gap-4">
            <Button variant="secondary" id="btn-schedule">Schedule Donation</Button>
            <Button variant="primary" id="btn-new-donation">+ New Donation</Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_KPI.map((kpi, idx) => (
            <MetricCard key={idx} title={kpi.title} value={kpi.value} icon={kpi.icon} trend={kpi.trend} color={kpi.color} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><TrendLineChart title="Monthly Trend" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><DonationBarChart title="Weekly Donations" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><StatusDonutChart title="Status Distribution" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><CategoryPieChart title="Food Categories" /></div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Recent Donations</h2>
            <a href="/donor/history" className="text-emerald-600 hover:text-emerald-700 font-medium text-sm">View All</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm">
                  <th className="p-4 font-medium">Food Name</th>
                  <th className="p-4 font-medium">Category</th>
                  <th className="p-4 font-medium">Qty</th>
                  <th className="p-4 font-medium">NGO</th>
                  <th className="p-4 font-medium">Status</th>
                  <th className="p-4 font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_RECENT.map(item => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors">
                    <td className="p-4 font-medium text-gray-800">{item.food}</td>
                    <td className="p-4"><Badge variant="outline">{item.category}</Badge></td>
                    <td className="p-4 text-gray-600">{item.qty}</td>
                    <td className="p-4 text-gray-600">{item.ngo}</td>
                    <td className="p-4"><StatusBadge status={item.status} /></td>
                    <td className="p-4 text-gray-500 text-sm">{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
