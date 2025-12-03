import React, { useEffect, useState } from 'react';
import { API_URL } from '../config/constants';
import { useAuth } from '../context/AuthContext';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [owners, setOwners] = useState([]);
  const { token } = useAuth();
  
  // Track which car is currently showing the dropdown
  const [editingCarId, setEditingCarId] = useState(null);
  // Track which car is currently saving to the API
  const [updatingCarId, setUpdatingCarId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const carsRes = await fetch(`${API_URL}/car-owners`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!carsRes.ok) throw new Error('Failed to fetch cars');
        const carsData = await carsRes.json();
        setCars(carsData);

        const ownersRes = await fetch(`${API_URL}/owner-list`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!ownersRes.ok) throw new Error('Failed to fetch owners');
        const ownersData = await ownersRes.json();
        setOwners(ownersData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [token]);

  const handleOwnerChange = async (carId, newOwnerId) => {
    setUpdatingCarId(carId); // Start loading spinner

    try {

      const response = await fetch(`${API_URL}/cars/${carId}/owner?ownerId=${newOwnerId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${token}` 
        },
      });

      if (!response.ok) throw new Error('Failed to update owner');

      // Update local state
      setCars(prevCars =>
        prevCars.map(car => {
          if (car.id === carId) {
            const newOwner = newOwnerId 
                ? owners.find(o => o.id === parseInt(newOwnerId)) 
                : null;
            
            return { 
                ...car, 
                ownerId: newOwnerId ? parseInt(newOwnerId) : null, 
                ownerName: newOwner ? newOwner.fullName : null 
            };
          }
          return car;
        })
      );

      // Close the edit mode (revert to text link)
      setEditingCarId(null);

    } catch (error) {
      console.error('Error updating owner:', error);
      alert('Failed to update owner. Please try again.');
    } finally {
        setUpdatingCarId(null); // Stop loading spinner
    }
  };

  const handleDeleteCar = async (carId) => {
      if(!window.confirm("Are you sure you want to delete this car?")) return;

      setUpdatingCarId(carId);
      try {
        const response = await fetch(`${API_URL}/cars/${carId}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) throw new Error('Failed to delete car');
        setCars(prevCars => prevCars.filter(car => car.id !== carId));
      } catch (error) {
          console.error('Error deleting car:', error);
          alert('Failed to delete car.');
          setUpdatingCarId(null);
      }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Car List</h2>
        <p className="text-sm text-gray-600">Click on an owner name to update it.</p>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Make</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Model</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Owner</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {cars.map((car) => (
                <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {car.make}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                    {car.model}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    {/* LOGIC: Show Select if editing, otherwise show Link */}
                    {editingCarId === car.id ? (
                        <div className="relative w-full max-w-xs">
                            <select
                                autoFocus
                                value={car.ownerId || ""} 
                                onChange={(e) => handleOwnerChange(car.id, e.target.value)}
                                onBlur={() => setEditingCarId(null)} // Close if clicked away
                                disabled={updatingCarId === car.id}
                                className="block w-full px-3 py-2 text-sm border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 border"
                            >
                                <option value="">---</option>
                                {owners.map((owner) => (
                                    <option key={owner.id} value={owner.id}>
                                    {owner.fullName}
                                    </option>
                                ))}
                            </select>
                            {updatingCarId === car.id && (
                                <div className="absolute right-2 top-2">
                                    <svg className="animate-spin h-5 w-5 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                </div>
                            )}
                        </div>
                    ) : (
                        <span 
                            onClick={() => setEditingCarId(car.id)}
                            className="text-blue-600 font-medium hover:underline hover:text-blue-800 cursor-pointer transition-colors"
                            title="Click to edit"
                        >
                            {car.ownerName || "---"}
                        </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                        onClick={() => handleDeleteCar(car.id)}
                        disabled={updatingCarId === car.id}
                        className="text-red-600 hover:text-red-900 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Delete
                    </button>
                  </td>
                </tr>
              ))}
              
              {cars.length === 0 && (
                  <tr>
                      <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                          No cars found.
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Cars;