import React from 'react';

const StatCard = ({ title, value, icon, iconBgColor, trend, trendValue }) => {
  const isPositive = trend === 'up';
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</p>
          {trendValue && (
            <div className="flex items-center mt-2">
              <span className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? '↑' : '↓'} {trendValue}
              </span>
              <span className="text-xs text-gray-500 ml-2">this month</span>
            </div>
          )}
        </div>
        <div className={`${iconBgColor} p-4 rounded-full`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;