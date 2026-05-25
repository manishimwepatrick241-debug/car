// pages/Dashboard.js
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import StatCard from '../components/StatCard';
import Spinner from '../components/Spinner';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(({ data }) => setStats(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { title: 'Total Vehicles', value: stats?.totalVehicles ?? 0, icon: '🚗', color: 'border-blue-500' },
    { title: 'Total Drivers', value: stats?.totalDrivers ?? 0, icon: '👤', color: 'border-green-500' },
    { title: 'Total Trips', value: stats?.totalTrips ?? 0, icon: '🗺️', color: 'border-yellow-500' },
    { title: 'Fuel Records', value: stats?.totalFuelRecords ?? 0, icon: '⛽', color: 'border-red-500' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Welcome back, {user?.full_name} 👋</h1>
        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your fleet today.</p>
      </div>

      {loading ? <Spinner /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => <StatCard key={card.title} {...card} />)}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
