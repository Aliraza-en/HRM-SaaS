import React, { useState } from 'react';
import Layout from '../components/Layout';

const Departments = () => {
  const [departments, setDepartments] = useState([
    {
      id: 1,
      name: 'Human Resources',
      head: 'Sarah Johnson',
      employeeCount: 15,
      description: 'Manages employee relations and organizational development',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Information Technology',
      head: 'Mike Chen',
      employeeCount: 25,
      description: 'Handles all technical operations and IT infrastructure',
      status: 'Active'
    },
    {
      id: 3,
      name: 'Finance',
      head: 'Lisa Rodriguez',
      employeeCount: 12,
      description: 'Manages financial operations and budgeting',
      status: 'Active'
    }
  ]);

  const [subDepartments, setSubDepartments] = useState([
    {
      id: 1,
      name: 'Recruitment',
      parentDepartment: 'Human Resources',
      head: 'John Smith',
      employeeCount: 5,
      status: 'Active'
    },
    {
      id: 2,
      name: 'Employee Relations',
      parentDepartment: 'Human Resources',
      head: 'Emma Davis',
      employeeCount: 4,
      status: 'Active'
    }
  ]);

  const [activeTab, setActiveTab] = useState('departments');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    head: '',
    description: '',
    parentDepartment: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'departments') {
      const newDepartment = {
        id: departments.length + 1,
        ...formData,
        employeeCount: 0,
        status: 'Active'
      };
      setDepartments([...departments, newDepartment]);
    } else {
      const newSubDepartment = {
        id: subDepartments.length + 1,
        ...formData,
        employeeCount: 0,
        status: 'Active'
      };
      setSubDepartments([...subDepartments, newSubDepartment]);
    }
    setFormData({
      name: '',
      head: '',
      description: '',
      parentDepartment: ''
    });
    setShowForm(false);
  };

  const handleDelete = (id, type) => {
    if (type === 'department') {
      setDepartments(departments.filter(dept => dept.id !== id));
    } else {
      setSubDepartments(subDepartments.filter(subDept => subDept.id !== id));
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Department Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : `Add New ${activeTab === 'departments' ? 'Department' : 'Sub-Department'}`}
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('departments')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'departments'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Departments
          </button>
          <button
            onClick={() => setActiveTab('subdepartments')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'subdepartments'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Sub-Departments
          </button>
        </div>

        {showForm && (
          <div className="data-table mb-6">
            <div className="table-header">
              <h2 className="table-title">Add New {activeTab === 'departments' ? 'Department' : 'Sub-Department'}</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">{activeTab === 'departments' ? 'Department' : 'Sub-Department'} Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Head *</label>
                  <input
                    type="text"
                    className="form-input"
                    value={formData.head}
                    onChange={(e) => setFormData({...formData, head: e.target.value})}
                    required
                  />
                </div>
                {activeTab === 'subdepartments' && (
                  <div className="form-group">
                    <label className="form-label">Parent Department *</label>
                    <select
                      className="form-select"
                      value={formData.parentDepartment}
                      onChange={(e) => setFormData({...formData, parentDepartment: e.target.value})}
                      required
                    >
                      <option value="">Select Parent Department</option>
                      {departments.map(dept => (
                        <option key={dept.id} value={dept.name}>{dept.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="form-group md:col-span-2">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="submit" className="btn btn-success">Save {activeTab === 'departments' ? 'Department' : 'Sub-Department'}</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {/* Departments Table */}
        {activeTab === 'departments' && (
          <div className="data-table">
            <div className="table-header">
              <h2 className="table-title">Department List</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sl</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Head</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee Count</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {departments.map((dept, index) => (
                    <tr key={dept.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{dept.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{dept.head}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{dept.employeeCount}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{dept.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          dept.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {dept.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleDelete(dept.id, 'department')}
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
        )}

        {/* Sub-Departments Table */}
        {activeTab === 'subdepartments' && (
          <div className="data-table">
            <div className="table-header">
              <h2 className="table-title">Sub-Department List</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sl</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sub-Department Name</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parent Department</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Head</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee Count</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {subDepartments.map((subDept, index) => (
                    <tr key={subDept.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{subDept.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{subDept.parentDepartment}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{subDept.head}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{subDept.employeeCount}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          subDept.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {subDept.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleDelete(subDept.id, 'subdepartment')}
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
        )}
      </div>
    </Layout>
  );
};

export default Departments;
