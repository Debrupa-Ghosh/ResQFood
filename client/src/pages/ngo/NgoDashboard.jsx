import React from 'react';
import { motion } from 'framer-motion';
import DashboardLayout from '../../components/layout/DashboardLayout';
import MetricCard from '../../components/ui/MetricCard';
import TrendLineChart from '../../components/charts/TrendLineChart';
import DonationBarChart from '../../components/charts/DonationBarChart';
import CategoryPieChart from '../../components/charts/CategoryPieChart';
import StatusDonutChart from '../../components/charts/StatusDonutChart';
import Button from '../../components/ui/Button';
import { Package, CheckCircle, Truck, Utensils, AlertTriangle, Sparkles } from 'lucide-react';

const MOCK_KPI = [
  { title: 'Available Donations', value: '24', icon: Package, color: 'text-blue-500', trend: 5 },
  { title: 'Recommended', value: '8', icon: Sparkles, color: 'text-emerald-500', trend: 2 },
  { title: 'Accepted', value: '15', icon: CheckCircle, color: 'text-teal-500', trend: 10 },
  { title: 'Completed Deliveries', value: '1,204', icon: Truck, color: 'text-green-500', trend: 15 },
  { title: 'Meals Received', value: '24,500', icon: Utensils, color: 'text-orange-500', trend: 12 },
  { title: 'Urgent', value: '3', icon: AlertTriangle, color: 'text-red-500', trend: -1 },
];

export default function NgoDashboard() {
  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">NGO Dashboard</h1>
          <Button variant="primary" id="btn-view-available">View Available Food</Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_KPI.map((kpi, idx) => (
            <MetricCard key={idx} title={kpi.title} value={kpi.value} icon={kpi.icon} trend={kpi.trend} color={kpi.color} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><TrendLineChart title="Monthly Meals Received" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><DonationBarChart title="Top Donor Restaurants" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><CategoryPieChart title="Food Categories" /></div>
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100"><StatusDonutChart title="Acceptance Rate" /></div>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
