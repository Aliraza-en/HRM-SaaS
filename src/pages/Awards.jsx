import React, { useState } from 'react';
import Layout from '../components/Layout';

const Awards = () => {
  const [awards, setAwards] = useState([
    {
      id: 1,
      name: 'Employee of the Month',
      description: 'Outstanding performance and dedication',
      giftItem: 'Gift Card $100',
      date: '2024-01-15',
      employeeName: 'John Doe',
      awardBy: 'HR Manager'
    },
    {
      id: 2,
      name: 'Best Team Player',
      description: 'Exceptional collaboration and teamwork',
      giftItem: 'Team Lunch Voucher',
      date: '2024-01-10',
      employeeName: 'Jane Smith',
      awardBy: 'Department Head'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    giftItem: '',
    date: '',
    employeeName: '',
    awardBy: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAward = {
      id: awards.length + 1,
      ...formData
    };
    setAwards([...awards, newAward]);
    setFormData({
      name: '',
      description: '',
      giftItem: '',
      date: '',
      employeeName: '',
      awardBy: ''
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setAwards(awards.filter(award => award.id !== id));
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Awards Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'Add New Award'}
          </button>
        </div>

        {showForm && (
          <div className="data-table mb-6">
            <div className="table-header">
              <h2 className="table-title">Add New Award</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Award Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Employee Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.employeeName}
                    onChange={(e) => setFormData({...formData, employeeName: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Gift Item</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.giftItem}
                    onChange={(e) => setFormData({...formData, giftItem: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Date *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Award By *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.awardBy}
                    onChange={(e) => setFormData({...formData, awardBy: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="submit" className="btn btn-success">Save Award</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="data-table">
          <div className="table-header">
            <h2 className="table-title">Award List</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sl</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Award Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gift Item</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Award By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {awards.map((award, index) => (
                  <tr key={award.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{award.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{award.description}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{award.giftItem}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{award.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{award.employeeName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{award.awardBy}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleDelete(award.id)}
                        className="btn btn-danger text-xs px-3 py-1"
                      >
                        Delete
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

export default Awards;
