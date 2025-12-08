import React from 'react';
import { BASE_URL } from '../../config/constants';

const RecentCars = ({ cars }) => {
  if (!cars || cars.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Cars</h3>
        <p className="text-gray-500 text-center py-8">No recent cars</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Cars</h3>
      <div className="space-y-4">
        {cars.map((car) => (
          <div key={car.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            {car.picturePath ? (
              <img
                src={`${BASE_URL}/uploads/${car.picturePath}`}
                alt={car.make}
                className="w-16 h-16 object-cover rounded-lg border border-gray-200"
              />
            ) : (
              <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {car.make} {car.model}
              </p>
              <p className="text-xs text-gray-500">
                {car.plateNo} • {car.year} • {car.color}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Owner: {car.ownerName || 'N/A'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentCars;