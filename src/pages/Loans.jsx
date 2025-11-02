import React, { useState } from 'react';
import Layout from '../components/Layout';

const Loans = () => {
  const [loans, setLoans] = useState([
    {
      id: 1,
      employeeName: 'John Doe',
      loanType: 'Personal Loan',
      amount: 5000,
      interestRate: 8.5,
      duration: 12,
      monthlyPayment: 450,
      totalAmount: 5400,
      status: 'Active',
      approvedDate: '2024-01-15',
      repaymentStart: '2024-02-01'
    },
    {
      id: 2,
      employeeName: 'Jane Smith',
      loanType: 'Home Loan',
      amount: 15000,
      interestRate: 7.2,
      duration: 24,
      monthlyPayment: 680,
      totalAmount: 16320,
      status: 'Active',
      approvedDate: '2024-01-10',
      repaymentStart: '2024-02-01'
    },
    {
      id: 3,
      employeeName: 'Mike Johnson',
      loanType: 'Education Loan',
      amount: 8000,
      interestRate: 6.0,
      duration: 18,
      monthlyPayment: 480,
      totalAmount: 8640,
      status: 'Completed',
      approvedDate: '2023-06-01',
      repaymentStart: '2023-07-01'
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    employeeName: '',
    loanType: '',
    amount: '',
    interestRate: '',
    duration: '',
    approvedDate: '',
    repaymentStart: ''
  });

  const calculateLoan = (amount, interestRate, duration) => {
    const principal = parseFloat(amount);
    const rate = parseFloat(interestRate) / 100 / 12;
    const months = parseInt(duration);

    const monthlyPayment = (principal * rate * Math.pow(1 + rate, months)) / (Math.pow(1 + rate, months) - 1);
    const totalAmount = monthlyPayment * months;

    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalAmount: Math.round(totalAmount)
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { monthlyPayment, totalAmount } = calculateLoan(
      formData.amount,
      formData.interestRate,
      formData.duration
    );

    const newLoan = {
      id: loans.length + 1,
      ...formData,
      monthlyPayment,
      totalAmount,
      status: 'Active'
    };
    setLoans([...loans, newLoan]);
    setFormData({
      employeeName: '',
      loanType: '',
      amount: '',
      interestRate: '',
      duration: '',
      approvedDate: '',
      repaymentStart: ''
    });
    setShowForm(false);
  };

  const handleDelete = (id) => {
    setLoans(loans.filter(loan => loan.id !== id));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Completed': return 'bg-blue-100 text-blue-800';
      case 'Overdue': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Loan Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn btn-primary"
          >
            {showForm ? 'Cancel' : 'Add New Loan'}
          </button>
        </div>

        {showForm && (
          <div className="data-table mb-6">
            <div className="table-header">
              <h2 className="table-title">Add New Loan</h2>
            </div>
            <form onSubmit={handleSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <label className="form-label">Loan Type *</label>
                  <select
                    className="form-select"
                    value={formData.loanType}
                    onChange={(e) => setFormData({...formData, loanType: e.target.value})}
                    required
                  >
                    <option value="">Select Loan Type</option>
                    <option value="Personal Loan">Personal Loan</option>
                    <option value="Home Loan">Home Loan</option>
                    <option value="Education Loan">Education Loan</option>
                    <option value="Medical Loan">Medical Loan</option>
                    <option value="Vehicle Loan">Vehicle Loan</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Loan Amount ($) *</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.amount}
                    onChange={(e) => setFormData({...formData, amount: e.target.value})}
                    required
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Interest Rate (%) *</label>
                  <input
                    type="number"
                    className="form-input"
                    step="0.1"
                    value={formData.interestRate}
                    onChange={(e) => setFormData({...formData, interestRate: e.target.value})}
                    required
                    min="0"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Duration (Months) *</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: e.target.value})}
                    required
                    min="1"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Approved Date *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.approvedDate}
                    onChange={(e) => setFormData({...formData, approvedDate: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group md:col-span-2">
                  <label className="form-label">Repayment Start Date *</label>
                  <input
                    type="date"
                    className="form-input"
                    value={formData.repaymentStart}
                    onChange={(e) => setFormData({...formData, repaymentStart: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-4 mt-6">
                <button type="submit" className="btn btn-success">Save Loan</button>
                <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        )}

        <div className="data-table">
          <div className="table-header">
            <h2 className="table-title">Loan List</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sl</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Employee Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loan Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Interest Rate</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Payment</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {loans.map((loan, index) => (
                  <tr key={loan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{loan.employeeName}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{loan.loanType}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${loan.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{loan.interestRate}%</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{loan.duration} months</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${loan.monthlyPayment}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${loan.totalAmount.toLocaleString()}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(loan.status)}`}>
                        {loan.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleDelete(loan.id)}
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

export default Loans;
