import React, { useEffect, useState } from 'react';
import { API_URL, BASE_URL } from '../config/constants';
import { useAuth } from '../context/AuthContext';

const Cars = () => {
  const { token } = useAuth();
  const [cars, setCars] = useState([]);
  const [owners, setOwners] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Pagination State
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [pageSize] = useState(5);

  // Form State
  const initialFormState = {
    plateNo: '',
    make: '',
    model: '',
    year: new Date().getFullYear(),
    color: '',
    ownerId: '',
    picture: null
  };
  const [formData, setFormData] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);

  // Track which car is editing
  const [editingCarId, setEditingCarId] = useState(null);
  const [updatingCarId, setUpdatingCarId] = useState(null);
  
  // Image modal state
  const [modalImage, setModalImage] = useState(null);

  // Fetch owners list (for dropdown)
  const fetchOwners = async () => {
    try {
      const response = await fetch(`${API_URL}/owner-list`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!response.ok) throw new Error('Failed to fetch owners');
      const data = await response.json();
      setOwners(data);
    } catch (error) {
      console.error("Error fetching owners:", error);
      alert("Failed to load owners list");
    }
  };

  // Fetch cars with pagination
  const fetchCars = async (pageNumber) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/cars?page=${pageNumber}&size=${pageSize}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) throw new Error('Failed to fetch cars');
      
      const data = await response.json();
      setCars(data.content);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error(error);
      alert("Error loading cars");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOwners();
  }, [token]);

  useEffect(() => {
    fetchCars(page);
  }, [page, token]);

  // Client-side validation
  const validateForm = () => {
    const errors = {};
    
    if (!formData.plateNo.trim()) {
      errors.plateNo = 'Plate number is required';
    } else if (!/^[A-Z0-9-\s]{3,15}$/i.test(formData.plateNo)) {
      errors.plateNo = 'Invalid plate number format (3-15 alphanumeric characters)';
    }

    if (!formData.make.trim()) {
      errors.make = 'Make is required';
    } else if (formData.make.length < 2 || formData.make.length > 50) {
      errors.make = 'Make must be between 2 and 50 characters';
    }

    if (!formData.model.trim()) {
      errors.model = 'Model is required';
    } else if (formData.model.length < 1 || formData.model.length > 50) {
      errors.model = 'Model must be between 1 and 50 characters';
    }

    const currentYear = new Date().getFullYear();
    if (!formData.year) {
      errors.year = 'Year is required';
    } else if (formData.year < 1900 || formData.year > currentYear + 1) {
      errors.year = `Year must be between 1900 and ${currentYear + 1}`;
    }

    if (!formData.color.trim()) {
      errors.color = 'Color is required';
    } else if (formData.color.length < 2 || formData.color.length > 30) {
      errors.color = 'Color must be between 2 and 30 characters';
    }

    if (!formData.ownerId) {
      errors.ownerId = 'Owner is required';
    }

    if (formData.picture) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      const maxSize = 5 * 1024 * 1024; // 5MB

      if (!validTypes.includes(formData.picture.type)) {
        errors.picture = 'Only JPG, JPEG, PNG, and GIF images are allowed';
      } else if (formData.picture.size > maxSize) {
        errors.picture = 'Image size must be less than 5MB';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, picture: file }));
      
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);

      // Clear error
      if (formErrors.picture) {
        setFormErrors(prev => ({ ...prev, picture: '' }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('plateNo', formData.plateNo.trim());
      formDataToSend.append('make', formData.make.trim());
      formDataToSend.append('model', formData.model.trim());
      formDataToSend.append('year', formData.year);
      formDataToSend.append('color', formData.color.trim());
      formDataToSend.append('ownerId', formData.ownerId);
      
      if (formData.picture) {
        formDataToSend.append('picture', formData.picture);
      }

      const response = await fetch(`${API_URL}/cars`, {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`
          // Don't set Content-Type for FormData, browser will set it with boundary
        },
        body: formDataToSend
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to create car');
      }

      // Reset form and refresh list
      setFormData(initialFormState);
      setPreviewImage(null);
      setFormErrors({});
      fetchCars(page);
      alert("Car added successfully");
    } catch (error) {
      console.error(error);
      alert(error.message || "Failed to save car");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOwnerChange = async (carId, newOwnerId) => {
    setUpdatingCarId(carId);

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

      setEditingCarId(null);
    } catch (error) {
      console.error('Error updating owner:', error);
      alert('Failed to update owner. Please try again.');
    } finally {
      setUpdatingCarId(null);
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
      
      // Refresh current page
      fetchCars(page);
    } catch (error) {
      console.error('Error deleting car:', error);
      alert('Failed to delete car.');
    } finally {
      setUpdatingCarId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Car Management</h2>
        <p className="text-sm text-gray-600">Add new cars or manage existing ones.</p>
      </div>

      {/* --- CREATE FORM --- */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Car</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Plate Number */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Plate Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="plateNo"
                placeholder="ABC-1234"
                value={formData.plateNo}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.plateNo ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {formErrors.plateNo && (
                <p className="mt-1 text-xs text-red-600">{formErrors.plateNo}</p>
              )}
            </div>

            {/* Make */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Make <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="make"
                placeholder="Toyota"
                value={formData.make}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.make ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {formErrors.make && (
                <p className="mt-1 text-xs text-red-600">{formErrors.make}</p>
              )}
            </div>

            {/* Model */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Model <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="model"
                placeholder="Camry"
                value={formData.model}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.model ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {formErrors.model && (
                <p className="mt-1 text-xs text-red-600">{formErrors.model}</p>
              )}
            </div>

            {/* Year */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="year"
                min="1900"
                max={new Date().getFullYear() + 1}
                value={formData.year}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.year ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {formErrors.year && (
                <p className="mt-1 text-xs text-red-600">{formErrors.year}</p>
              )}
            </div>

            {/* Color */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Color <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="color"
                placeholder="Silver"
                value={formData.color}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.color ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {formErrors.color && (
                <p className="mt-1 text-xs text-red-600">{formErrors.color}</p>
              )}
            </div>

            {/* Owner */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Owner <span className="text-red-500">*</span>
              </label>
              <select
                name="ownerId"
                value={formData.ownerId}
                onChange={handleInputChange}
                className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                  formErrors.ownerId ? 'border-red-500' : 'border-gray-300'
                }`}
              >
                <option value="">Select Owner</option>
                {owners.map((owner) => (
                  <option key={owner.id} value={owner.id}>
                    {owner.fullName}
                  </option>
                ))}
              </select>
              {formErrors.ownerId && (
                <p className="mt-1 text-xs text-red-600">{formErrors.ownerId}</p>
              )}
            </div>
          </div>

          {/* Picture Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Car Picture
            </label>
            <input
              type="file"
              accept="image/jpeg,image/jpg,image/png,image/gif"
              onChange={handleFileChange}
              className={`w-full px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500 ${
                formErrors.picture ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {formErrors.picture && (
              <p className="mt-1 text-xs text-red-600">{formErrors.picture}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              Accepted formats: JPG, JPEG, PNG, GIF. Max size: 5MB
            </p>
            
            {/* Image Preview */}
            {previewImage && (
              <div className="mt-3">
                <img 
                  src={previewImage} 
                  alt="Preview" 
                  className="h-32 w-auto rounded-md border border-gray-300"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'Saving...' : 'Add Car'}
            </button>
          </div>
        </form>
      </div>

      {/* --- DATA TABLE --- */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Plate No</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Make</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Model</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Color</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Owner</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Picture</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center text-gray-500">Loading...</td>
                </tr>
              ) : cars.length > 0 ? (
                cars.map((car) => (
                  <tr key={car.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {car.plateNo}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {car.make}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {car.model}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {car.year}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {car.color}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {editingCarId === car.id ? (
                        <div className="relative w-full max-w-xs">
                          <select
                            autoFocus
                            value={car.ownerId || ""} 
                            onChange={(e) => handleOwnerChange(car.id, e.target.value)}
                            onBlur={() => setEditingCarId(null)}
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
                      {car.picturePath ? (
                        <img 
                          src={`${BASE_URL}/uploads/${car.picturePath}`} 
                          alt={car.make} 
                          className="h-12 w-auto rounded border border-gray-300 cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => setModalImage(`${BASE_URL}/uploads/${car.picturePath}`)}
                        />
                      ) : (
                        <span className="text-gray-400">No image</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleDeleteCar(car.id)}
                        disabled={updatingCarId === car.id}
                        className="text-red-600 hover:text-red-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-8 text-center text-gray-500">No cars found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* --- PAGINATION CONTROLS --- */}
        <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-200">
          <div className="text-sm text-gray-700">
            Showing page <span className="font-medium">{page + 1}</span> of <span className="font-medium">{totalPages || 1}</span>
          </div>
          <div className="flex space-x-1">
            {/* Previous Button */}
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0 || loading}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            
            {/* Page Numbers */}
            {Array.from({ length: totalPages }, (_, i) => {
              // Show first page, last page, current page, and pages around current
              const shouldShow = 
                i === 0 || 
                i === totalPages - 1 || 
                (i >= page - 1 && i <= page + 1);
              
              // Show ellipsis
              const showEllipsisBefore = i === page - 2 && page > 2;
              const showEllipsisAfter = i === page + 2 && page < totalPages - 3;
              
              return (
                <React.Fragment key={i}>
                  {showEllipsisBefore && (
                    <span className="px-3 py-1 text-gray-500">...</span>
                  )}
                  
                  {shouldShow && (
                    <button
                      onClick={() => setPage(i)}
                      disabled={loading}
                      className={`px-3 py-1 border rounded-md text-sm font-medium transition-colors ${
                        page === i
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {i + 1}
                    </button>
                  )}
                  
                  {showEllipsisAfter && (
                    <span className="px-3 py-1 text-gray-500">...</span>
                  )}
                </React.Fragment>
              );
            })}
            
            {/* Next Button */}
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={page >= totalPages - 1 || loading || totalPages === 0}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* --- IMAGE MODAL --- */}
      {modalImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setModalImage(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300 text-2xl font-bold"
            >
              ✕
            </button>
            <img 
              src={modalImage} 
              alt="Car" 
              className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default Cars;