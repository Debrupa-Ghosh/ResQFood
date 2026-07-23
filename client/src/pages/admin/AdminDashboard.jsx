import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MetricCard from '../../components/ui/MetricCard';
import TrendLineChart from '../../components/charts/TrendLineChart';
import DonationBarChart from '../../components/charts/DonationBarChart';
import CategoryPieChart from '../../components/charts/CategoryPieChart';
import StatusDonutChart from '../../components/charts/StatusDonutChart';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import { Store, Building, Package, ShieldAlert, CheckCircle, Leaf, Users } from 'lucide-react';

const MOCK_KPI = [
  { title: 'Total Restaurants', value: '450', icon: Store, color: 'text-emerald-500', trend: 5 },
  { title: 'Total NGOs', value: '120', icon: Building, color: 'text-teal-500', trend: 3 },
  { title: 'Total Donations', value: '15,234', icon: Package, color: 'text-blue-500', trend: 15 },
  { title: 'Pending Verification', value: '12', icon: ShieldAlert, color: 'text-orange-500', trend: -2 },
  { title: 'Completed Deliveries', value: '14,800', icon: CheckCircle, color: 'text-green-500', trend: 18 },
  { title: 'Food Waste Prevented', value: '45,200 kg', icon: Leaf, color: 'text-emerald-600', trend: 20 },
  { title: 'Active Users', value: '2,150', icon: Users, color: 'text-blue-600', trend: 8 },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
          <Button variant="primary" id="btn-export-report">Export Full Report</Button>
        </div>
        
        <div className="flex overflow-x-auto pb-4 gap-4 scrollbar-hide">
          {MOCK_KPI.map((kpi, idx) => (
            <div key={idx} className="min-w-[250px]">
              <MetricCard title={kpi.title} value={kpi.value} icon={kpi.icon} trend={kpi.trend} color={kpi.color} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><TrendLineChart title="Donation Trends" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><DonationBarChart title="Top 5 Restaurants" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><CategoryPieChart title="Food Categories" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><StatusDonutChart title="Delivery Success Rate" /></div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-6">
          <div className="p-4 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-800">Pending Verifications</h2>
            <a href="/admin/verify" className="text-blue-600 hover:text-blue-700 font-medium text-sm">View All</a>
          </div>
          <div className="p-4">
            <p className="text-gray-500 text-sm">Review newly registered NGOs and Restaurants to ensure platform integrity.</p>
            {/* Table placeholder */}
            <div className="mt-4 border rounded-lg overflow-hidden">
               <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                 <div>
                   <p className="font-medium text-gray-800">Helping Hands NGO</p>
                   <p className="text-sm text-gray-500">Registered: Today, 10:30 AM</p>
                 </div>
                 <div className="flex gap-2">
                   <Button variant="outline" size="sm" id="btn-reject-1">Reject</Button>
                   <Button variant="primary" size="sm" id="btn-approve-1">Approve</Button>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
