import React, { useState, useEffect } from 'react';
import {
  FaUsers,
  FaUserCheck,
  FaUserTimes,
  FaCalendarAlt,
  FaChartBar,
  FaEye,
  FaUserPlus,
  FaMoneyBillWave,
  FaTrophy,
  FaBullhorn,
  FaAward,
  FaCopyright,
  FaBriefcase,
  FaClock,
  FaFileAlt,
  FaBuilding,
  FaHandshake,
  FaExclamationTriangle,
  FaArrowUp,
  FaArrowDown,
  FaMinus
} from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Area, AreaChart } from 'recharts';
import Layout from '../components/Layout';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      const data = await import('../data/dashboard.json');
      setDashboardData(data.default);
    };
    fetchDashboardData();
  }, []);

  if (!dashboardData) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="flex flex-col items-center space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-600"></div>
            <p className="text-gray-600 font-medium">Loading dashboard...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const statsCards = [
    {
      title: 'Total Employees',
      value: dashboardData.totalEmployees,
      icon: FaUsers,
      gradient: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      change: '+12%',
      changeType: 'positive',
      changeText: 'from last month'
    },
    {
      title: 'Present Today',
      value: dashboardData.todayPresent,
      icon: FaUserCheck,
      gradient: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      textColor: 'text-green-600',
      change: '+5%',
      changeType: 'positive',
      changeText: 'from yesterday'
    },
    {
      title: 'Absent Today',
      value: dashboardData.todayAbsent,
      icon: FaUserTimes,
      gradient: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      textColor: 'text-red-600',
      change: '-2%',
      changeType: 'negative',
      changeText: 'from yesterday'
    },
    {
      title: 'On Leave',
      value: dashboardData.todayLeave,
      icon: FaCalendarAlt,
      gradient: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      textColor: 'text-yellow-600',
      change: '+1%',
      changeType: 'neutral',
      changeText: 'from yesterday'
    },
  ];

  const weeklyData = [
    { day: 'Mon', present: 142, absent: 8, leave: 3 },
    { day: 'Tue', present: 138, absent: 12, leave: 5 },
    { day: 'Wed', present: 145, absent: 5, leave: 2 },
    { day: 'Thu', present: 140, absent: 10, leave: 4 },
    { day: 'Fri', present: 137, absent: 13, leave: 5 },
  ];

  const departmentData = dashboardData.departmentAttendance.map((dept, index) => ({
    ...dept,
    color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][index]
  }));

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h1>
              <p className="text-gray-600">Monitor your HR metrics and team performance</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-500">Last updated</p>
                <p className="text-sm font-medium text-gray-900">{new Date().toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsCards.map((card, index) => {
            const Icon = card.icon;
            const ChangeIcon = card.changeType === 'positive' ? FaArrowUp :
                              card.changeType === 'negative' ? FaArrowDown : FaMinus;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${card.gradient} shadow-lg`}>
                    <Icon className="text-white text-xl" />
                  </div>
                  <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${
                    card.changeType === 'positive' ? 'bg-green-100 text-green-800' :
                    card.changeType === 'negative' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    <ChangeIcon className="text-xs" />
                    <span>{card.change}</span>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mb-1">{card.value}</p>
                  <p className="text-xs text-gray-500">{card.changeText}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Attendance Trend */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Weekly Attendance Trend</h3>
                <p className="text-sm text-gray-600">Employee attendance over the past week</p>
              </div>
              <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option>This Week</option>
                <option>Last Week</option>
                <option>Last Month</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="presentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="absentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="day" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E5E7EB',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Area type="monotone" dataKey="present" stroke="#10B981" fillOpacity={1} fill="url(#presentGradient)" strokeWidth={3} />
                <Area type="monotone" dataKey="absent" stroke="#EF4444" fillOpacity={1} fill="url(#absentGradient)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Department Distribution */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900">Department Distribution</h3>
              <p className="text-sm text-gray-600">Employee count by department</p>
            </div>
            <div className="flex items-center justify-center mb-6">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="present"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {departmentData.map((dept, index) => (
                <div key={dept.department} className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: dept.color }}
                  ></div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{dept.department}</p>
                    <p className="text-xs text-gray-600">{dept.present} employees</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Recent Activities */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">Recent Activities</h3>
                <p className="text-sm text-gray-600">Latest system activities</p>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <FaUserPlus className="text-green-600 text-xs" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">New employee onboarded</p>
                  <p className="text-xs text-gray-600">John Smith joined IT department</p>
                  <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaMoneyBillWave className="text-blue-600 text-xs" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Payroll processed</p>
                  <p className="text-xs text-gray-600">Monthly salary payments completed</p>
                  <p className="text-xs text-gray-500 mt-1">4 hours ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                  <FaCalendarAlt className="text-yellow-600 text-xs" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Leave request approved</p>
                  <p className="text-xs text-gray-600">Sarah Johnson - Annual leave</p>
                  <p className="text-xs text-gray-500 mt-1">6 hours ago</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900">Quick Actions</h3>
              <p className="text-sm text-gray-600">Common HR tasks</p>
            </div>
            <div className="space-y-3">
              <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 rounded-xl transition-all duration-200 border border-blue-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <FaUserPlus className="text-white text-sm" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-blue-900">Add Employee</p>
                    <p className="text-xs text-blue-700">Create new employee profile</p>
                  </div>
                </div>
                <FaArrowUp className="text-blue-500 transform rotate-45" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-green-100 hover:from-green-100 hover:to-green-200 rounded-xl transition-all duration-200 border border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-500 rounded-lg">
                    <FaMoneyBillWave className="text-white text-sm" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-green-900">Process Payroll</p>
                    <p className="text-xs text-green-700">Run payroll calculations</p>
                  </div>
                </div>
                <FaArrowUp className="text-green-500 transform rotate-45" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100 hover:from-purple-100 hover:to-purple-200 rounded-xl transition-all duration-200 border border-purple-200">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-500 rounded-lg">
                    <FaFileAlt className="text-white text-sm" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-purple-900">Generate Report</p>
                    <p className="text-xs text-purple-700">Create HR analytics report</p>
                  </div>
                </div>
                <FaArrowUp className="text-purple-500 transform rotate-45" />
              </button>
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900">System Health</h3>
              <p className="text-sm text-gray-600">Current system status</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-900">Server Status</span>
                </div>
                <span className="text-sm font-semibold text-green-700">Online</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-green-900">Database</span>
                </div>
                <span className="text-sm font-semibold text-green-700">Healthy</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium text-blue-900">Backup</span>
                </div>
                <span className="text-sm font-semibold text-blue-700">In Progress</span>
              </div>
            </div>
          </div>
        </div>

        {/* Notices */}
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Important Notices</h3>
              <p className="text-sm text-gray-600">Company announcements and updates</p>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dashboardData.notices.map((notice) => (
              <div key={notice.id} className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <FaBullhorn className="text-blue-600 text-sm" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{notice.title}</h4>
                    <p className="text-xs text-gray-600 mb-2">{notice.message}</p>
                    <p className="text-xs text-gray-500">{notice.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
