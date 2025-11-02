import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  FaTachometerAlt,
  FaUsers,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaTrophy,
  FaCalendarCheck,
  FaProjectDiagram,
  FaShoppingCart,
  FaSignOutAlt,
  FaAward,
  FaBuilding,
  FaFileAlt,
  FaCreditCard,
  FaBullhorn,
  FaChartBar,
  FaGift,
  FaCog,
  FaUserPlus,
  FaClipboardList
} from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const location = useLocation();
  const { logout, user } = useAuth();

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FaTachometerAlt },
    { path: '/attendance', label: 'Attendance', icon: FaCalendarCheck },
    { path: '/awards', label: 'Awards', icon: FaAward },
    { path: '/departments', label: 'Departments', icon: FaBuilding },
    { path: '/employees', label: 'Employees', icon: FaUsers },
    { path: '/leaves', label: 'Leaves', icon: FaCalendarAlt },
    { path: '/loans', label: 'Loans', icon: FaCreditCard },
    { path: '/notice-board', label: 'Notice Board', icon: FaBullhorn },
    { path: '/payroll', label: 'Payroll', icon: FaMoneyBillWave },
    { path: '/procurement', label: 'Procurement', icon: FaShoppingCart },
    { path: '/projects', label: 'Projects', icon: FaProjectDiagram },
    { path: '/recruitment', label: 'Recruitment', icon: FaUserPlus },
    { path: '/reports', label: 'Reports', icon: FaChartBar },
    { path: '/rewards', label: 'Rewards Points', icon: FaGift },
    { path: '/settings', label: 'Settings', icon: FaCog },
  ];

  return (
    <div className="hrm-sidebar">
      <div className="p-4 border-b border-blue-500">
        <h1 className="text-xl font-bold text-white mb-1">HRM Dashboard</h1>
        <p className="text-sm text-blue-200">Welcome, {user?.role}</p>
      </div>
      <nav className="flex-1 px-4 py-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-700 text-white shadow-lg'
                      : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                  }`}
                >
                  <Icon className="mr-3 text-lg" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="p-4 border-t border-blue-500">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-sm font-medium text-blue-100 rounded-lg hover:bg-blue-700 hover:text-white transition-all duration-200"
        >
          <FaSignOutAlt className="mr-3 text-lg" />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
