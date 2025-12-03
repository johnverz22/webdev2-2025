import React, { useEffect, useState } from 'react';
import { API_URL } from '../config/constants';
import { useAuth } from '../context/AuthContext';

const Owners = () => {
    const { token } = useAuth();
    const [owners, setOwners] = useState([]);
    const [loading, setLoading] = useState(false);
    
    // Pagination State
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [pageSize] = useState(3); // Adjust items per page here

    // Form State
    const initialFormState = { firstName: '', lastName: '', email: '', phone: '' };
    const [formData, setFormData] = useState(initialFormState);
    const [submitting, setSubmitting] = useState(false);

    const fetchOwners = async (pageNumber) => {
        setLoading(true);
        try {
            // Spring Boot Pageable uses 0-index for pages
            const response = await fetch(`${API_URL}/owners?page=${pageNumber}&size=${pageSize}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            
            if (!response.ok) throw new Error('Failed to fetch owners');
            
            const data = await response.json();
            setOwners(data.content);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error(error);
            alert("Error loading owners");
        } finally {
            setLoading(false);
        }
    };

    // Fetch on mount or when page changes
    useEffect(() => {
        fetchOwners(page);
    }, [page, token]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const response = await fetch(`${API_URL}/owners`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify(formData)
            });

            if (!response.ok) throw new Error('Failed to create owner');

            // Refresh list and reset form
            setFormData(initialFormState);
            fetchOwners(page); // Reload current page
            alert("Owner added successfully");
        } catch (error) {
            console.error(error);
            alert("Failed to save owner");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id) => {
        if(!window.confirm("Are you sure you want to delete this owner?")) return;

        try {
            const response = await fetch(`${API_URL}/owners/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Failed to delete owner');
            
            // Reload page
            fetchOwners(page);
        } catch (error) {
            console.error(error);
            alert("Failed to delete owner");
        }
    };

    return (
        <div className="max-w-6xl mx-auto p-6">
            <div className="mb-6">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Owner Management</h2>
                <p className="text-sm text-gray-600">Add new owners or manage existing ones.</p>
            </div>

            {/* --- CREATE FORM --- */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Add New Owner</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="px-4 py-2 border rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                    
                    <div className="md:col-span-2 lg:col-span-4 flex justify-end">
                        <button
                            type="submit"
                            disabled={submitting}
                            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
                        >
                            {submitting ? 'Saving...' : 'Add Owner'}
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
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Phone</th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {loading ? (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">Loading...</td>
                                </tr>
                            ) : owners.length > 0 ? (
                                owners.map((owner) => (
                                    <tr key={owner.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{owner.firstName} {owner.lastName}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {owner.email || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {owner.phone || '-'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button 
                                                onClick={() => handleDelete(owner.id)}
                                                className="text-red-600 hover:text-red-900 transition-colors"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-8 text-center text-gray-500">No owners found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
                
                {/* --- PAGINATION CONTROLS --- */}
                <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t border-gray-200">
                    <div className="text-sm text-gray-700">
                        Page <span className="font-medium">{page + 1}</span> of <span className="font-medium">{totalPages || 1}</span>
                    </div>
                    <div className="flex space-x-2">
                        <button
                            onClick={() => setPage(p => Math.max(0, p - 1))}
                            disabled={page === 0 || loading}
                            className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        <button
                            onClick={() => setPage(p => p + 1)}
                            disabled={page >= totalPages - 1 || loading || totalPages === 0}
                            className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Owners;