import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { FaShoppingCart, FaTruck, FaClock, FaCheck, FaPlus, FaEye } from 'react-icons/fa';

const Procurement = () => {
  const [procurements, setProcurements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const mockProcurements = [
        {
          id: 1,
          item: 'Office Chairs',
          vendor: 'FurniturePlus',
          quantity: 50,
          unitPrice: 150,
          total: 7500,
          status: 'Delivered',
          date: '2024-01-10'
        },
        {
          id: 2,
          item: 'Laptops',
          vendor: 'TechSolutions',
          quantity: 20,
          unitPrice: 1200,
          total: 24000,
          status: 'Ordered',
          date: '2024-01-20'
        },
        {
          id: 3,
          item: 'Printer Paper',
          vendor: 'OfficeSupplies Co.',
          quantity: 100,
          unitPrice: 25,
          total: 2500,
          status: 'Pending',
          date: '2024-01-25'
        }
      ];
      setProcurements(mockProcurements);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredProcurements = procurements.filter(procurement =>
    filter === 'All' || procurement.status === filter
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Delivered': return 'bg-green-100 text-green-800';
      case 'Ordered': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Delivered': return <FaCheck className="text-green-500" />;
      case 'Ordered': return <FaTruck className="text-blue-500" />;
      case 'Pending': return <FaClock className="text-yellow-500" />;
      default: return null;
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="px-6 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center">
              <FaShoppingCart className="mr-3 text-orange-500" />
              Procurement Management
            </h1>
            <p className="text-gray-600 mt-2">Manage procurement requests, orders, and vendor relationships</p>
          </div>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center">
            <FaPlus className="mr-2" />
            New Request
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <FaShoppingCart className="text-orange-500 text-2xl mr-3" />
              <div>
                <p className="text-gray-600">Total Orders</p>
                <p className="text-2xl font-bold text-gray-900">{procurements.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <FaCheck className="text-green-500 text-2xl mr-3" />
              <div>
                <p className="text-gray-600">Delivered</p>
                <p className="text-2xl font-bold text-gray-900">
                  {procurements.filter(p => p.status === 'Delivered').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <FaTruck className="text-blue-500 text-2xl mr-3" />
              <div>
                <p className="text-gray-600">In Transit</p>
                <p className="text-2xl font-bold text-gray-900">
                  {procurements.filter(p => p.status === 'Ordered').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-center">
              <FaClock className="text-yellow-500 text-2xl mr-3" />
              <div>
                <p className="text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-gray-900">
                  {procurements.filter(p => p.status === 'Pending').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Ordered">Ordered</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        {/* Procurement Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Item
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Vendor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Unit Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProcurements.map((procurement) => (
                  <tr key={procurement.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{procurement.item}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{procurement.vendor}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{procurement.quantity}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">${procurement.unitPrice}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">${procurement.total.toLocaleString()}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(procurement.status)}`}>
                        {getStatusIcon(procurement.status)}
                        <span className="ml-1">{procurement.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(procurement.date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-indigo-600 hover:text-indigo-900">
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Procurement;
