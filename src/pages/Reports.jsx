import React, { useState } from 'react';
import Layout from '../components/Layout';

const Reports = () => {
  const [activeTab, setActiveTab] = useState('attendance');
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: ''
  });

  const attendanceReports = [
    {
      id: 1,
      employeeName: 'John Doe',
      department: 'IT',
      totalDays: 22,
      presentDays: 20,
      absentDays: 2,
      lateDays: 1,
      overtimeHours: 5
    },
    {
      id: 2,
      employeeName: 'Jane Smith',
      department: 'HR',
      totalDays: 22,
      presentDays: 21,
      absentDays: 1,
      lateDays: 0,
      overtimeHours: 2
    }
  ];

  const leaveReports = [
    {
      id: 1,
      employeeName: 'John Doe',
      department: 'IT',
      leaveType: 'Annual Leave',
      startDate: '2024-01-15',
      endDate: '2024-01-20',
      days: 6,
      status: 'Approved'
    },
    {
      id: 2,
      employeeName: 'Jane Smith',
      department: 'HR',
      leaveType: 'Sick Leave',
      startDate: '2024-01-10',
      endDate: '2024-01-12',
      days: 3,
      status: 'Approved'
    }
  ];

  const employeeReports = [
    {
      id: 1,
      name: 'John Doe',
      department: 'IT',
      position: 'Developer',
      joinDate: '2022-01-15',
      salary: 75000,
      performance: 'Excellent',
      attendance: '95%'
    },
    {
      id: 2,
      name: 'Jane Smith',
      department: 'HR',
      position: 'Manager',
      joinDate: '2021-06-01',
      salary: 85000,
      performance: 'Good',
      attendance: '98%'
    }
  ];

  const payrollReports = [
    {
      id: 1,
      employeeName: 'John Doe',
      department: 'IT',
      basicSalary: 60000,
      allowances: 10000,
      deductions: 5000,
      netSalary: 65000,
      payPeriod: 'January 2024'
    },
    {
      id: 2,
      employeeName: 'Jane Smith',
      department: 'HR',
      basicSalary: 70000,
      allowances: 12000,
      deductions: 6000,
      netSalary: 76000,
      payPeriod: 'January 2024'
    }
  ];

  const handleGenerateReport = () => {
    // In a real application, this would generate and download the report
    alert(`Generating ${activeTab} report for date range: ${dateRange.startDate} to ${dateRange.endDate}`);
  };

  const renderReportTable = () => {
    let data = [];
    let columns = [];

    switch (activeTab) {
      case 'attendance':
        data = attendanceReports;
        columns = [
          { key: 'employeeName', label: 'Employee Name' },
          { key: 'department', label: 'Department' },
          { key: 'totalDays', label: 'Total Days' },
          { key: 'presentDays', label: 'Present Days' },
          { key: 'absentDays', label: 'Absent Days' },
          { key: 'lateDays', label: 'Late Days' },
          { key: 'overtimeHours', label: 'Overtime Hours' }
        ];
        break;
      case 'leave':
        data = leaveReports;
        columns = [
          { key: 'employeeName', label: 'Employee Name' },
          { key: 'department', label: 'Department' },
          { key: 'leaveType', label: 'Leave Type' },
          { key: 'startDate', label: 'Start Date' },
          { key: 'endDate', label: 'End Date' },
          { key: 'days', label: 'Days' },
          { key: 'status', label: 'Status' }
        ];
        break;
      case 'employee':
        data = employeeReports;
        columns = [
          { key: 'name', label: 'Name' },
          { key: 'department', label: 'Department' },
          { key: 'position', label: 'Position' },
          { key: 'joinDate', label: 'Join Date' },
          { key: 'salary', label: 'Salary' },
          { key: 'performance', label: 'Performance' },
          { key: 'attendance', label: 'Attendance' }
        ];
        break;
      case 'payroll':
        data = payrollReports;
        columns = [
          { key: 'employeeName', label: 'Employee Name' },
          { key: 'department', label: 'Department' },
          { key: 'basicSalary', label: 'Basic Salary' },
          { key: 'allowances', label: 'Allowances' },
          { key: 'deductions', label: 'Deductions' },
          { key: 'netSalary', label: 'Net Salary' },
          { key: 'payPeriod', label: 'Pay Period' }
        ];
        break;
      default:
        return null;
    }

    return (
      <div className="data-table">
        <div className="table-header">
          <h2 className="table-title">
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Report
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sl</th>
                {columns.map((column, index) => (
                  <th key={index} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {column.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                  {columns.map((column, colIndex) => (
                    <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {column.key === 'salary' || column.key === 'basicSalary' || column.key === 'allowances' || column.key === 'deductions' || column.key === 'netSalary'
                        ? `$${item[column.key].toLocaleString()}`
                        : item[column.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>
          <button
            onClick={handleGenerateReport}
            className="btn btn-primary"
          >
            Generate Report
          </button>
        </div>

        {/* Date Range Filter */}
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Report Filters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                type="date"
                className="form-input"
                value={dateRange.startDate}
                onChange={(e) => setDateRange({...dateRange, startDate: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                type="date"
                className="form-input"
                value={dateRange.endDate}
                onChange={(e) => setDateRange({...dateRange, endDate: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Report Type</label>
              <select
                className="form-select"
                value={activeTab}
                onChange={(e) => setActiveTab(e.target.value)}
              >
                <option value="attendance">Attendance Report</option>
                <option value="leave">Leave Report</option>
                <option value="employee">Employee Report</option>
                <option value="payroll">Payroll Report</option>
                <option value="adhoc">Adhoc Report</option>
              </select>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex space-x-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('attendance')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'attendance'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Attendance
          </button>
          <button
            onClick={() => setActiveTab('leave')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'leave'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Leave
          </button>
          <button
            onClick={() => setActiveTab('employee')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'employee'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Employee
          </button>
          <button
            onClick={() => setActiveTab('payroll')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'payroll'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Payroll
          </button>
          <button
            onClick={() => setActiveTab('adhoc')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === 'adhoc'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Adhoc
          </button>
        </div>

        {/* Report Content */}
        {activeTab === 'adhoc' ? (
          <div className="data-table">
            <div className="table-header">
              <h2 className="table-title">Adhoc Report Generator</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Report Configuration</h3>
                  <div className="space-y-4">
                    <div className="form-group">
                      <label className="form-label">Report Name</label>
                      <input type="text" className="form-input" placeholder="Enter report name" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Data Source</label>
                      <select className="form-select">
                        <option>Employees</option>
                        <option>Attendance</option>
                        <option>Payroll</option>
                        <option>Leaves</option>
                        <option>Projects</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Columns to Include</label>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" defaultChecked />
                          Employee Name
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" defaultChecked />
                          Department
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          Position
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="mr-2" />
                          Salary
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Filters</h3>
                  <div className="space-y-4">
                    <div className="form-group">
                      <label className="form-label">Department</label>
                      <select className="form-select">
                        <option>All Departments</option>
                        <option>IT</option>
                        <option>HR</option>
                        <option>Finance</option>
                        <option>Marketing</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Employee Status</label>
                      <select className="form-select">
                        <option>All</option>
                        <option>Active</option>
                        <option>Inactive</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date Range</label>
                      <div className="grid grid-cols-2 gap-2">
                        <input type="date" className="form-input" />
                        <input type="date" className="form-input" />
                      </div>
                    </div>
                  </div>
                  <button className="btn btn-success w-full mt-4">Generate Adhoc Report</button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          renderReportTable()
        )}
      </div>
    </Layout>
  );
};

export default Reports;
