import { useState, useEffect } from 'react';
import StatCard from '../components/dashboard/StatCard';
import BarChart from '../components/dashboard/BarChart';
import PieChart from '../components/dashboard/PieChart';
import LineChart from '../components/dashboard/LineChart';
import RecentCars from '../components/dashboard/RecentCars';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config/constants';

const Dashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState({
    totalCars: 0,
    totalOwners: 0,
    carsThisMonth: 0,
    ownersThisMonth: 0,
  });
  const [carsByMake, setCarsByMake] = useState([]);
  const [carsByYear, setCarsByYear] = useState([]);
  const [carsByColor, setCarsByColor] = useState([]);
  const [recentCars, setRecentCars] = useState([]);
  const [loading, setLoading] = useState(true);


  // Auto update stat every two seconds
  useEffect(() => {
    let interval;

    const fetchStats = async () => {
      try {
        const res = await fetch(`${API_URL}/dashboard/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (res.ok) setStats(await res.json());
      } catch (e) {
        console.error(e);
      }
    };

    fetchStats();  // run immediately
    interval = setInterval(fetchStats, 2000);  // run every 2s

    return () => clearInterval(interval);
  }, [token]);


  // Update after every load
  useEffect(() => {
    const fetchStaticData = async () => {
      try {
        const makeRes = await fetch(`${API_URL}/dashboard/cars-by-make`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (makeRes.ok) setCarsByMake(await makeRes.json());

        const yearRes = await fetch(`${API_URL}/dashboard/cars-by-year`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (yearRes.ok) setCarsByYear(await yearRes.json());

        const colorRes = await fetch(`${API_URL}/dashboard/cars-by-color`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (colorRes.ok) setCarsByColor(await colorRes.json());

        const recentRes = await fetch(`${API_URL}/dashboard/recent-cars?limit=5`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (recentRes.ok) setRecentCars(await recentRes.json());
      } catch (e) {
        console.error(e);
      }finally { setLoading(false); }
    };

    fetchStaticData();
  }, [token]);






  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <svg className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your car management system</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Cars"
          value={stats.totalCars}
          icon={
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
          iconBgColor="bg-blue-100"
          trend={stats.carsThisMonth > 0 ? 'up' : 'down'}
          trendValue={`+${stats.carsThisMonth}`}
        />

        <StatCard
          title="Total Owners"
          value={stats.totalOwners}
          icon={
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          }
          iconBgColor="bg-green-100"
          trend={stats.ownersThisMonth > 0 ? 'up' : 'down'}
          trendValue={`+${stats.ownersThisMonth}`}
        />

        <StatCard
          title="Average Cars/Owner"
          value={(stats.totalCars / stats.totalOwners || 0).toFixed(1)}
          icon={
            <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          }
          iconBgColor="bg-yellow-100"
        />

        <StatCard
          title="New This Month"
          value={stats.carsThisMonth}
          icon={
            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
          iconBgColor="bg-purple-100"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <BarChart
          data={carsByMake}
          title="Cars by Make"
          dataKey="count"
          labelKey="make"
          color="bg-blue-500"
        />
        <LineChart
          data={carsByYear}
          title="Cars by Year"
          dataKey="count"
          labelKey="year"
        />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PieChart
            data={carsByColor}
            title="Cars by Color"
            dataKey="count"
            labelKey="color"
          />
        </div>
        <div className="lg:col-span-2">
          <RecentCars cars={recentCars} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;